import { useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for infinite scroll using IntersectionObserver
 * @param {Function} onIntersect - Callback when sentinel enters viewport
 * @param {boolean} hasMore - Whether more data exists
 * @param {boolean} loading - Whether data is currently loading
 * @returns {React.RefObject} - Ref to attach to sentinel element
 */
const useInfiniteScroll = (onIntersect, hasMore, loading) => {
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  const handleIntersect = useCallback(
    (entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && hasMore && !loading) {
        onIntersect();
      }
    },
    [onIntersect, hasMore, loading]
  );

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '200px', // Trigger 200px before the element enters viewport
      threshold: 0,
    });

    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [handleIntersect]);

  return sentinelRef;
};

export default useInfiniteScroll;
