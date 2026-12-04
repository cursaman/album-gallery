'use client';

import { useEffect, useState } from 'react';

export function useRandomPhoto(count, storageKey) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (count < 2) return;
    let previous = -1;
    try {
      const saved = window.sessionStorage.getItem(storageKey);
      if (saved !== null) previous = Number(saved);
    } catch {
      // The image can still change when storage is unavailable.
    }
    const hasPrevious = Number.isInteger(previous) && previous >= 0 && previous < count;
    const pick = Math.floor(Math.random() * (count - (hasPrevious ? 1 : 0)));
    const next = hasPrevious && pick >= previous ? pick + 1 : pick;
    setIndex(next);
    try {
      window.sessionStorage.setItem(storageKey, String(next));
    } catch {
      // Keep the selected image for this visit.
    }
  }, [count, storageKey]);

  return index;
}
