import { useState } from 'react';
import type {
  CreateUserInputBodyDto,
  UpdateUserInputBodyDto,
  ErrorResponseDto,
} from '@/sdk/users/api';
import { UsersService } from './users.service';

export interface UserRow {
  id: string;
  name: string;
  email: string;
  photo?: string;
  countryCodePhone?: string;
  areaCodePhone?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  userStatus?: string;
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Hook do recurso principal "User".
 *
 * A API atual (src/sdk/users) NAO possui endpoint de listagem nem de exclusao.
 * Portanto a lista e mantida em estado local: comeca vazia e e populada com os
 * registros criados/atualizados/carregados durante a sessao. Quando o backend
 * disponibilizar um findAll, basta acrescentar a chamada em UsersService e
 * preencher `users` aqui.
 */
export function useUsers() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [users, setUsers] = useState<UserRow[]>([]);
  const [user, setUser] = useState<UserRow | null>(null);

  const upsertLocal = (record: UserRow) => {
    if (!record?.id) return;
    setUsers((prev) => {
      const exists = prev.some((u) => u.id === record.id);
      if (exists) {
        return prev.map((u) =>
          u.id === record.id ? { ...u, ...record } : u,
        );
      }
      return [record, ...prev];
    });
  };

  // Sem endpoint de listagem: apenas limpa o estado de erro e devolve a lista
  // local atual (mantida em memoria durante a sessao).
  const findAll = async () => {
    setLoading(true);
    setError(null);
    try {
      return users;
    } finally {
      setLoading(false);
    }
  };

  const findById = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = (await UsersService.findById(id)) as UserRow;
      setUser(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateUserInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = (await UsersService.create(data)) as UserRow;
      setUser(result);
      upsertLocal(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateUserInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = (await UsersService.update(id, data)) as UserRow;
      setUser(result);
      upsertLocal({ ...result, id: result.id ?? id });
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    error,
    users,
    user,
    findAll,
    findById,
    create,
    update,
  };
}
