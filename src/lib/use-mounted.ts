import { useEffect, useState } from "react";

/** Same false on the server and the first client paint, so auth UI does not mismatch. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
