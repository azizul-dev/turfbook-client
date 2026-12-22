"use client";

import { useCallback, useEffect, useState } from "react";

// Loads data in the browser and tracks loading and error:
//   const { data, isLoading, error, reload } = useData(() => getMyBookings(user._id), user._id);
// `key` tells the hook when to load again (for example when the user changes).
export default function useData<T>(load: () => Promise<T>, key: string) {
  const [version, setVersion] = useState(0); // reload() adds 1, which loads again
  const fullKey = `${key}#${version}`;
  const [result, setResult] = useState<{ key: string; data?: T; error?: string }>({ key: "" });

  useEffect(() => {
    let isCurrent = true; // ignore an old answer that arrives after a newer request
    load()
      .then((data) => isCurrent && setResult({ key: fullKey, data }))
      .catch((error: Error) => isCurrent && setResult({ key: fullKey, error: error.message }));
    return () => {
      isCurrent = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- load again only when the key changes
  }, [fullKey]);

  const reload = useCallback(() => setVersion((v) => v + 1), []);
  const isFresh = result.key === fullKey;

  return {
    data: result.data, // keeps the old data while reloading, so the table doesn't flash
    error: isFresh ? result.error : undefined,
    isLoading: !isFresh && result.data === undefined,
    isReloading: !isFresh && result.data !== undefined,
    reload,
  };
}
