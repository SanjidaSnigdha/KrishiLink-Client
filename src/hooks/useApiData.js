import { useCallback, useEffect, useState } from "react";
import { api } from "../api/api";

// loads data from the server and refreshes it every few seconds
const useApiData = (path, refreshMs = 5000) => {
  const [state, setState] = useState({ path: null, data: null, error: "" });

  const reload = useCallback(() => {
    api(path)
      .then((data) => setState({ path, data, error: "" }))
      .catch((e) =>
        setState((old) => ({
          path,
          data: old.path === path ? old.data : null,
          error: e.message,
        })),
      );
  }, [path]);

  useEffect(() => {
    reload();
    const id = setInterval(reload, refreshMs);
    return () => clearInterval(id);
  }, [reload, refreshMs]);

  const current = state.path === path;
  return {
    data: current ? state.data : null,
    error: current ? state.error : "",
    reload,
  };
};

export default useApiData;
