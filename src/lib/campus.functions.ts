import { createServerFn } from "@tanstack/react-start";
import { getSql, type Sql } from "@/lib/db";
import { authMiddleware } from "@/lib/auth/middleware";
import {
  BUILDINGS,
  CREWS,
  CREW_FOR,
  type CategoryId,
  type FeedbackItem,
  type Overview,
  type PriorityId,
  type Profile,
  type RequestItem,
  type RoleId,
  type SimilarItem,
  type StatusId,
  type UpdateItem,
  isCategory,
} from "@/lib/campus";

const COLUMNS = `
  id, user_id, requester_name, category, title, description, building, location,
  priority, status, (image_data is not null) as has_image,
  exists(select 1 from feedback f where f.request_id = requests.id) as has_feedback,
  suggested_crew, assigned_crew, assigned_to, assigned_name, is_sample,
  rejection_reason, created_at, updated_at, resolved_at
`;

const QUEUE_ORDER = `
  case status when 'submitted' then 0 when 'in_progress' then 1 when 'resolved' then 2 else 3 end,
  case priority when 'safety' then 0 when 'blocking' then 1 when 'soon' then 2 else 3 end,
  created_at asc
`;

function cleanName(input: string): string {
  return input.trim().replace(/\s+/g, " ").slice(0, 80);
}

function asRole(value: unknown): RoleId {
  if (value === "staff" || value === "admin" || value === "requester") return value;
  return "requester";
}

function asStatus(value: unknown): StatusId {
  if (value === "submitted" || value === "in_progress" || value === "resolved" || value === "rejected") {
    return value;
  }
  return "submitted";
}

function asPriority(value: unknown): PriorityId {
  if (value === "routine" || value === "soon" || value === "blocking" || value === "safety") return value;
  return "routine";
}

function flag(value: unknown): boolean {
  return value === true || value === 1 || value === "t" || value === "true";
}

function num(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) ? n : 0;
}

function stamp(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "string" && value) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? value : parsed.toISOString();
  }
  return "";
}

function textOrNull(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed ? trimmed : null;
}

async function ensureProfile(sql: Sql, userId: string, hint: string): Promise<Profile> {
  const clean = cleanName(hint);
  const rows = await sql<Record<string, unknown>>`
    insert into profiles (user_id, display_name)
    values (${userId}, ${clean || "Campus user"})
    on conflict (user_id) do update set
      display_name = case
        when ${clean} <> '' and (profiles.display_name = '' or profiles.display_name = 'Campus user')
          then ${clean}
        else profiles.display_name
      end
    returning user_id, display_name, role
  `;
  const row = rows[0];
  if (!row) throw new Error("Profile was not saved.");
  return {
    userId: String(row.user_id),
    displayName: String(row.display_name || "Campus user"),
    role: asRole(row.role),
  };
}

function mapRequest(row: Record<string, unknown>, userId: string, withImage: boolean): RequestItem {
  const image = typeof row.image_data === "string" ? row.image_data : null;
  const isSample = flag(row.is_sample);
  const owner = String(row.user_id ?? "");
  return {
    id: String(row.id),
    requesterName: String(row.requester_name ?? ""),
    category: String(row.category ?? ""),
    title: String(row.title ?? ""),
    description: String(row.description ?? ""),
    building: String(row.building ?? ""),
    location: String(row.location ?? ""),
    priority: asPriority(row.priority),
    status: asStatus(row.status),
    hasImage: flag(row.has_image) || Boolean(image),
    imageData: withImage ? image : null,
    hasFeedback: flag(row.has_feedback),
    suggestedCrew: String(row.suggested_crew ?? ""),
    assignedCrew: textOrNull(row.assigned_crew),
    assignedTo: textOrNull(row.assigned_to),
    assignedName: textOrNull(row.assigned_name),
    isSample,
    rejectionReason: textOrNull(row.rejection_reason),
    createdAt: stamp(row.created_at),
    updatedAt: stamp(row.updated_at),
    resolvedAt: row.resolved_at ? stamp(row.resolved_at) : null,
    mine: owner === userId && !isSample,
  };
}

function canSee(role: RoleId, ownerId: string, userId: string): boolean {
  if (role === "admin" || role === "staff") return true;
  return ownerId === userId;
}

async function selectRequests(sql: Sql, where: string, params: unknown[], order: string) {
  return sql.query<Record<string, unknown>>(
    `select ${COLUMNS} from requests where ${where} order by ${order} limit 200`,
    params,
  );
}

async function logUpdate(
  sql: Sql,
  requestId: string,
  authorId: string,
  authorName: string,
  kind: string,
  body: string,
) {
  await sql`
    insert into request_updates (request_id, author_id, author_name, kind, body)
    values (${requestId}, ${authorId}, ${authorName}, ${kind}, ${body})
  `;
}

function cleanImage(image: unknown): string | null | "bad" {
  if (image == null || image === "") return null;
  if (typeof image !== "string") return "bad";
  if (!image.startsWith("data:image/jpeg;base64,")) return "bad";
  if (image.length > 220_000) return "bad";
  return image;
}

function isId(value: unknown): value is string {
  return typeof value === "string" && /^CSR-\d{1,8}$/.test(value);
}

export const getProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: { displayName?: string }) => ({
    displayName: typeof data?.displayName === "string" ? data.displayName : "",
  }))
  .handler(async ({ context, data }) => {
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, data.displayName);
    return { ok: true as const, profile };
  });

export const updateRole = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: { role?: string }) => ({ role: typeof data?.role === "string" ? data.role : "" }))
  .handler(async ({ context, data }) => {
    if (data.role !== "requester" && data.role !== "staff" && data.role !== "admin") {
      return { ok: false as const, error: "That desk does not exist." };
    }
    const sql = await getSql();
    await ensureProfile(sql, context.userId, "");
    const rows = await sql<Record<string, unknown>>`
      update profiles set role = ${data.role}
      where user_id = ${context.userId}
      returning user_id, display_name, role
    `;
    const row = rows[0];
    if (!row) return { ok: false as const, error: "Could not switch desks." };
    const profile: Profile = {
      userId: String(row.user_id),
      displayName: String(row.display_name || "Campus user"),
      role: asRole(row.role),
    };
    return { ok: true as const, profile };
  });

export const renameProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: { displayName?: string }) => ({
    displayName: typeof data?.displayName === "string" ? data.displayName : "",
  }))
  .handler(async ({ context, data }) => {
    const name = cleanName(data.displayName);
    if (name.length < 2) return { ok: false as const, error: "Use at least 2 characters." };
    const sql = await getSql();
    await ensureProfile(sql, context.userId, name);
    await sql`update profiles set display_name = ${name} where user_id = ${context.userId}`;
    return { ok: true as const, displayName: name };
  });

export const listRequests = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, "");
    const rows =
      profile.role === "requester"
        ? await selectRequests(
            sql,
            "user_id = $1 and is_sample = false",
            [context.userId],
            "updated_at desc",
          )
        : await selectRequests(sql, "true", [], QUEUE_ORDER);
    return {
      ok: true as const,
      requests: rows.map((row) => mapRequest(row, context.userId, false)),
    };
  });

export const getRequest = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((data: { id?: string }) => ({ id: data?.id ?? "" }))
  .handler(async ({ context, data }) => {
    if (!isId(data.id)) return { ok: false as const, error: "That request number does not look right." };
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, "");
    const rows = await sql.query<Record<string, unknown>>(
      `select ${COLUMNS}, image_data from requests where id = $1`,
      [data.id],
    );
    const row = rows[0];
    if (!row) return { ok: false as const, error: "That request does not exist." };
    if (!canSee(profile.role, String(row.user_id), context.userId)) {
      return { ok: false as const, error: "You do not have access to that request." };
    }
    const updates = await sql<Record<string, unknown>>`
      select id, author_name, kind, body, created_at
      from request_updates
      where request_id = ${data.id}
      order by created_at asc, id asc
    `;
    const feedbackRows = await sql<Record<string, unknown>>`
      select rating, comment, created_at from feedback where request_id = ${data.id}
    `;
    const feedbackRow = feedbackRows[0];
    const feedback: FeedbackItem | null = feedbackRow
      ? {
          rating: num(feedbackRow.rating),
          comment: String(feedbackRow.comment ?? ""),
          createdAt: stamp(feedbackRow.created_at),
        }
      : null;
    const updateItems: UpdateItem[] = updates.map((item) => ({
      id: num(item.id),
      authorName: String(item.author_name ?? ""),
      kind: String(item.kind ?? "note"),
      body: String(item.body ?? ""),
      createdAt: stamp(item.created_at),
    }));
    return {
      ok: true as const,
      request: mapRequest(row, context.userId, true),
      updates: updateItems,
      feedback,
    };
  });

export const findSimilar = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((data: { category?: string; building?: string }) => ({
    category: typeof data?.category === "string" ? data.category : "",
    building: typeof data?.building === "string" ? data.building : "",
  }))
  .handler(async ({ context, data }) => {
    if (!isCategory(data.category) || !BUILDINGS.includes(data.building as (typeof BUILDINGS)[number])) {
      return { ok: true as const, items: [] as SimilarItem[] };
    }
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, "");
    const rows = await sql<Record<string, unknown>>`
      select id, title, location, status
      from requests
      where category = ${data.category}
        and building = ${data.building}
        and status in ('submitted', 'in_progress')
      order by created_at desc
      limit 4
    `;
    const canOpen = profile.role === "staff" || profile.role === "admin";
    const items: SimilarItem[] = rows.map((row) => ({
      id: String(row.id),
      title: String(row.title ?? ""),
      location: String(row.location ?? ""),
      status: asStatus(row.status),
      canOpen,
    }));
    return { ok: true as const, items };
  });

type NewRequestInput = {
  category?: string;
  title?: string;
  description?: string;
  building?: string;
  location?: string;
  priority?: string;
  imageData?: string | null;
};

export const createRequest = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: NewRequestInput) => data ?? {})
  .handler(async ({ context, data }) => {
    const category = typeof data.category === "string" ? data.category : "";
    const title = typeof data.title === "string" ? data.title.trim() : "";
    const description = typeof data.description === "string" ? data.description.trim() : "";
    const building = typeof data.building === "string" ? data.building : "";
    const location = typeof data.location === "string" ? data.location.trim() : "";
    const priority = typeof data.priority === "string" ? data.priority : "";
    if (!isCategory(category)) return { ok: false as const, error: "Choose what kind of problem this is." };
    if (!BUILDINGS.includes(building as (typeof BUILDINGS)[number])) {
      return { ok: false as const, error: "Choose a building." };
    }
    if (location.length < 2 || location.length > 80) {
      return { ok: false as const, error: "Add the room or spot, in a few words." };
    }
    if (title.length < 4 || title.length > 120) {
      return { ok: false as const, error: "Give the problem a short title (4 to 120 characters)." };
    }
    if (description.length < 10 || description.length > 2000) {
      return { ok: false as const, error: "Add a little more detail so a crew knows what to look for." };
    }
    if (priority !== "routine" && priority !== "soon" && priority !== "blocking" && priority !== "safety") {
      return { ok: false as const, error: "Choose how urgent this is." };
    }
    const image = cleanImage(data.imageData);
    if (image === "bad") {
      return { ok: false as const, error: "That photo is too large or not a JPG. Try a smaller one." };
    }
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, "");
    const crew = CREW_FOR[category as CategoryId];
    const rows = await sql<{ id: string }>`
      insert into requests (
        id, user_id, requester_name, category, title, description, building, location,
        priority, status, image_data, suggested_crew
      )
      values (
        'CSR-' || nextval('request_num_seq')::text,
        ${context.userId},
        ${profile.displayName},
        ${category},
        ${title},
        ${description},
        ${building},
        ${location},
        ${priority},
        'submitted',
        ${image},
        ${crew}
      )
      returning id
    `;
    const id = rows[0]?.id;
    if (!id) return { ok: false as const, error: "The request was not saved." };
    await logUpdate(
      sql,
      id,
      context.userId,
      profile.displayName,
      "status",
      "Submitted. Waiting for a crew.",
    );
    return { ok: true as const, id };
  });

type ActionInput = {
  id?: string;
  type?: string;
  body?: string;
  note?: string;
  status?: string;
  crew?: string;
  rating?: number;
  comment?: string;
};

export const actOnRequest = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: ActionInput) => data ?? {})
  .handler(async ({ context, data }) => {
    if (!isId(data.id)) return { ok: false as const, error: "That request number does not look right." };
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, "");
    const rows = await sql<Record<string, unknown>>`
      select id, user_id, status, suggested_crew, assigned_crew
      from requests where id = ${data.id}
    `;
    const row = rows[0];
    if (!row) return { ok: false as const, error: "That request does not exist." };
    const ownerId = String(row.user_id);
    if (!canSee(profile.role, ownerId, context.userId)) {
      return { ok: false as const, error: "You do not have access to that request." };
    }
    const status = asStatus(row.status);
    const staff = profile.role === "staff" || profile.role === "admin";

    if (data.type === "note") {
      if (profile.role === "requester" && ownerId !== context.userId) {
        return { ok: false as const, error: "You can only add notes on your own requests." };
      }
      const body = typeof data.body === "string" ? data.body.trim() : "";
      if (body.length < 2 || body.length > 500) {
        return { ok: false as const, error: "Write a short note (up to 500 characters)." };
      }
      await logUpdate(sql, data.id, context.userId, profile.displayName, "note", body);
      await sql`update requests set updated_at = now() where id = ${data.id}`;
      return { ok: true as const };
    }

    if (data.type === "feedback") {
      if (ownerId !== context.userId) {
        return { ok: false as const, error: "Only the person who reported this can leave feedback." };
      }
      if (status !== "resolved") {
        return { ok: false as const, error: "Feedback opens after the request is resolved." };
      }
      const rating = Number(data.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        return { ok: false as const, error: "Choose a rating from 1 to 5." };
      }
      const comment = typeof data.comment === "string" ? data.comment.trim().slice(0, 500) : "";
      const existing = await sql`select request_id from feedback where request_id = ${data.id}`;
      if (existing.length) return { ok: false as const, error: "Feedback was already sent for this request." };
      await sql`
        insert into feedback (request_id, user_id, rating, comment)
        values (${data.id}, ${context.userId}, ${rating}, ${comment})
      `;
      const body = comment ? `Rated ${rating} out of 5. ${comment}` : `Rated ${rating} out of 5.`;
      await logUpdate(sql, data.id, context.userId, profile.displayName, "feedback", body);
      await sql`update requests set updated_at = now() where id = ${data.id}`;
      return { ok: true as const };
    }

    if (!staff) return { ok: false as const, error: "Switch to the maintenance desk to update this request." };

    if (data.type === "claim") {
      if (status !== "submitted" && status !== "in_progress") {
        return { ok: false as const, error: "Reopen the request before claiming it." };
      }
      await sql`
        update requests set
          assigned_to = ${context.userId},
          assigned_name = ${profile.displayName},
          assigned_crew = coalesce(assigned_crew, suggested_crew),
          status = 'in_progress',
          updated_at = now()
        where id = ${data.id}
      `;
      await logUpdate(
        sql,
        data.id,
        context.userId,
        profile.displayName,
        "assignment",
        `Claimed by ${profile.displayName}. Work started.`,
      );
      return { ok: true as const };
    }

    if (data.type === "assign") {
      if (profile.role !== "admin") {
        return { ok: false as const, error: "Switch to the facilities admin desk to assign a crew." };
      }
      if (status === "resolved" || status === "rejected") {
        return { ok: false as const, error: "Reopen the request before assigning a crew." };
      }
      const crew = typeof data.crew === "string" ? data.crew : "";
      if (!CREWS.includes(crew as (typeof CREWS)[number])) {
        return { ok: false as const, error: "Choose a crew." };
      }
      await sql`
        update requests set assigned_crew = ${crew}, updated_at = now()
        where id = ${data.id}
      `;
      await logUpdate(
        sql,
        data.id,
        context.userId,
        profile.displayName,
        "assignment",
        `Assigned to ${crew}.`,
      );
      return { ok: true as const };
    }

    if (data.type === "status") {
      const next = typeof data.status === "string" ? data.status : "";
      if (next !== "submitted" && next !== "in_progress" && next !== "resolved" && next !== "rejected") {
        return { ok: false as const, error: "That status is not used here." };
      }
      const note = typeof data.note === "string" ? data.note.trim() : "";
      if ((next === "resolved" || next === "rejected") && note.length < 8) {
        return {
          ok: false as const,
          error: "Write at least a short sentence so the requester knows what happened.",
        };
      }
      const body =
        next === "rejected"
          ? `Rejected. ${note}`
          : next === "resolved"
            ? note
            : next === "in_progress"
              ? note || "Work started."
              : note || "Reopened. Waiting for a crew.";
      await sql`
        update requests set
          status = ${next},
          rejection_reason = case when ${next} = 'rejected' then ${note} else null end,
          resolved_at = case when ${next} = 'resolved' then now() else null end,
          updated_at = now()
        where id = ${data.id}
      `;
      await logUpdate(sql, data.id, context.userId, profile.displayName, "status", body);
      return { ok: true as const };
    }

    return { ok: false as const, error: "That action was not understood." };
  });

export const getOverview = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }): Promise<{ ok: true; overview: Overview } | { ok: false; error: string }> => {
    const sql = await getSql();
    const profile = await ensureProfile(sql, context.userId, "");
    if (profile.role !== "admin") {
      return { ok: false, error: "Switch to the facilities admin desk to see the campus overview." };
    }
    const counts = await sql<Record<string, unknown>>`
      select status, count(*) as n from requests group by status
    `;
    const byStatus: Record<string, number> = {};
    for (const row of counts) byStatus[String(row.status)] = num(row.n);
    const categories = await sql<Record<string, unknown>>`
      select category, count(*) as n from requests group by category order by n desc, category asc
    `;
    const safety = await sql<Record<string, unknown>>`
      select count(*) as n from requests
      where priority = 'safety' and status in ('submitted', 'in_progress')
    `;
    const feedback = await sql<Record<string, unknown>>`
      select count(*) as n, avg(rating) as avg from feedback
    `;
    const feedbackCount = num(feedback[0]?.n);
    const avgRaw = feedback[0]?.avg;
    const unassignedRows = await selectRequests(
      sql,
      "status in ('submitted', 'in_progress') and assigned_crew is null",
      [],
      "created_at asc",
    );
    const agingRows = await selectRequests(
      sql,
      "status in ('submitted', 'in_progress') and created_at < now() - interval '3 days'",
      [],
      "created_at asc",
    );
    const notes = await sql<Record<string, unknown>>`
      select f.rating, f.comment, f.request_id, f.created_at, r.title
      from feedback f
      join requests r on r.id = f.request_id
      order by f.created_at desc
      limit 5
    `;
    const overview: Overview = {
      submitted: byStatus.submitted ?? 0,
      inProgress: byStatus.in_progress ?? 0,
      resolved: byStatus.resolved ?? 0,
      rejected: byStatus.rejected ?? 0,
      safetyOpen: num(safety[0]?.n),
      feedbackAvg:
        feedbackCount === 0 || avgRaw == null ? null : Math.round(Number(avgRaw) * 10) / 10,
      feedbackCount,
      byCategory: categories.map((row) => ({ category: String(row.category), n: num(row.n) })),
      unassigned: unassignedRows.map((row) => mapRequest(row, context.userId, false)),
      aging: agingRows.map((row) => mapRequest(row, context.userId, false)),
      recentFeedback: notes.map((row) => ({
        requestId: String(row.request_id),
        title: String(row.title ?? ""),
        rating: num(row.rating),
        comment: String(row.comment ?? ""),
        createdAt: stamp(row.created_at),
      })),
    };
    return { ok: true, overview };
  });
