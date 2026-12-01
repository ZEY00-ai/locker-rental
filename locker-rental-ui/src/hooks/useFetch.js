import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

export default function useFetch(path) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState({ path: null, data: null, error: "" });

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();

    api(path, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setState({ path, data, error: "" });
      })
      .catch((e) => {
        if (controller.signal.aborted) return;
        setState((s) => ({
          path,
          data: s.path === path ? s.data : null,
          error: e.message,
        }));
      });

    return () => controller.abort();
  }, [path, version]);

  const fresh = state.path === path;
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  return {
    data: fresh ? state.data : null,
    error: fresh ? state.error : "",
    loading: Boolean(path) && !fresh,
    reload,
  };
}