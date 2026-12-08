import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { getProfile, listRequests, renameProfile, updateRole } from "@/lib/campus.functions";
import { roleMeta, type Profile, type RequestItem, type RoleId } from "@/lib/campus";
import { useMounted } from "@/lib/use-mounted";

type CampusContextValue =
  | { state: "loading" }
  | { state: "signed_out" }
  | { state: "error"; message: string; retry: () => void }
  | {
      state: "ready";
      profile: Profile;
      setRole: (role: RoleId) => Promise<void>;
      rename: (name: string) => Promise<string | null>;
      pending: boolean;
      banner: string;
    };

const CampusContext = createContext<CampusContextValue>({ state: "loading" });

function errorText(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  return "Could not open the desk.";
}

export function CampusProvider({ children }: { children: ReactNode }) {
  const { user, isPending } = useCurrentUserState();
  const mounted = useMounted();
  const queryClient = useQueryClient();
  const [pending, setPending] = useState(false);
  const [banner, setBanner] = useState("");
  const hint = user?.displayName?.trim() || user?.primaryEmail?.split("@")[0] || "";

  const query = useQuery({
    queryKey: ["profile", user?.id],
    enabled: mounted && Boolean(user),
    queryFn: () => getProfile({ data: { displayName: hint } }),
  });

  const setRole = useCallback(
    async (role: RoleId) => {
      setPending(true);
      setBanner(`Switching to the ${roleMeta(role).label.toLowerCase()} desk.`);
      try {
        const res = await updateRole({ data: { role } });
        if (!res.ok) {
          setBanner(res.error);
          return;
        }
        await queryClient.invalidateQueries();
        setBanner(`Now at the ${roleMeta(role).label.toLowerCase()} desk.`);
      } catch (error) {
        setBanner(errorText(error));
      } finally {
        setPending(false);
      }
    },
    [queryClient],
  );

  const rename = useCallback(
    async (name: string) => {
      setPending(true);
      try {
        const res = await renameProfile({ data: { displayName: name } });
        if (!res.ok) return res.error;
        await queryClient.invalidateQueries();
        return null;
      } catch (error) {
        return errorText(error);
      } finally {
        setPending(false);
      }
    },
    [queryClient],
  );

  const value = useMemo<CampusContextValue>(() => {
    if (!mounted || isPending) return { state: "loading" };
    if (!user) return { state: "signed_out" };
    if (query.isError) {
      const message = /unauthorized/i.test(errorText(query.error))
        ? "Your session is still opening. Try again in a moment."
        : errorText(query.error);
      return { state: "error", message, retry: () => void query.refetch() };
    }
    if (!query.data) return { state: "loading" };
    if (!query.data.ok) return { state: "error", message: "Could not open your desk.", retry: () => void query.refetch() };
    return { state: "ready", profile: query.data.profile, setRole, rename, pending, banner };
  }, [mounted, isPending, user, query, setRole, rename, pending, banner]);

  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>;
}

export function useCampus() {
  return useContext(CampusContext);
}

export function useReadyCampus() {
  const campus = useCampus();
  if (campus.state !== "ready") throw new Error("Desk is not ready");
  return campus;
}

export function useEntry() {
  const { user, isPending } = useCurrentUserState();
  const mounted = useMounted();
  if (!mounted || isPending) return "loading" as const;
  if (!user) return "out" as const;
  return "in" as const;
}

export function useRequestList() {
  const { profile } = useReadyCampus();
  return useQuery({
    queryKey: ["requests", profile.role, profile.userId],
    queryFn: async (): Promise<RequestItem[]> => {
      const res = await listRequests();
      if (!res.ok) throw new Error("Could not load requests.");
      return res.requests;
    },
  });
}
