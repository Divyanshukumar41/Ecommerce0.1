import { useState } from 'react';
import { useInfiniteScroll } from 'react-infinite-scroll-component';

function Pagination() {
  const [items, setItems] = useState(initialItems);
  const [hasMore, setHasMore] = useState(true);

  const { sentinelRef, isLoading } = useInfiniteScroll({
    next: async () => {
      const more = await api.getItems({
        offset: items.length,
      });

      if (more.length === 0) {
        setHasMore(false);
        return;
      }

      setItems((prev) => [...prev, ...more]);
    },
    hasMore,
    dataLength: items.length,
  });

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}

      <li ref={sentinelRef} aria-hidden="true" />

      {isLoading && <li>Loading...</li>}

      {!hasMore && <li>All items loaded.</li>}
    </ul>
  );
}

export default Pagination;