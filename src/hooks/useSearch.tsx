import type { SearchResult } from '@/types';
import { useEffect, useState } from 'react';

const useSearch = (searchTerm: string) => {
  const [data, setData] = useState<SearchResult[]>([]);
  const [error, setError] = useState();

  useEffect(() => {
    fetch('/api/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ searchTerm }),
    })
      .then((res) => res.json())
      .then((response) => {
        setData(response);
      })
      .catch((err) => {
        console.log(err);
        setError(err);
      });
  }, [searchTerm]);

  return { data, error };
};

export default useSearch;
