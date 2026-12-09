import { useCallback, useEffect, useRef, useState } from "react";
import { loadSavedIds, storeSavedIds } from "../lib/savedStorage";

export function useSavedIds() {
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const savedRef = useRef<number[]>(savedIds);
  savedRef.current = savedIds;

  useEffect(() => {
    loadSavedIds().then(setSavedIds);
  }, []);

  const toggleSaved = useCallback((id: number) => {
    const current = savedRef.current;
    const next = current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id];

    setSavedIds(next);
    storeSavedIds(next);
  }, []);

  return { savedIds, toggleSaved };
}