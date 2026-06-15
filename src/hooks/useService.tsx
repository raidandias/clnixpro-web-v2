import { useCallback, useState } from 'react';

export function useService<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const findAll = useCallback(async function <R>(fn: () => Promise<R>) {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result as unknown as T);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const findOne = useCallback(async function <R>(fn: () => Promise<R>) {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result as unknown as T);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const create = useCallback(async function <R>(fn: () => Promise<R>) {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result as unknown as T);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const update = useCallback(async function <R>(fn: () => Promise<R>) {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(result as unknown as T);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const remove = useCallback(async function <R>(fn: () => Promise<R>) {
    setLoading(true);
    setError(null);
    try {
      const result = await fn();
      setData(null);
      return result;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    data,
    loading,
    error,
    findAll,
    findOne,
    create,
    update,
    remove,
  };
}
