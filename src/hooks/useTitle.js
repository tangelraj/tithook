import { useEffect, useRef } from "react";

/**
 * useTitle - sets document.title
 * @param {string} title - The title to set. If falsy, title is not updated.
 * @param {{ restoreOnUnmount?: boolean, suffix?: string }} options
 */
export function useTitle(title, options = {}) {
  const { restoreOnUnmount = true, suffix = "" } = options;
  const prevTitleRef = useRef(document.title);

  useEffect(() => {
    if (title !== undefined && title !== null) {
      // Use template with suffix if provided
      const finalTitle = String(title) + (suffix ? String(suffix) : "");
      document.title = finalTitle;
    }
  // Only update when `title` or `suffix` changes
  }, [title, suffix]);

  useEffect(() => {
    return () => {
      if (restoreOnUnmount) {
        document.title = prevTitleRef.current;
      }
    };
  }, [restoreOnUnmount]);
}
