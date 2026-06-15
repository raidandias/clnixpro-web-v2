import { useState } from 'react';
import type {
  CreateAccountInputBodyDto,
  UpdateAccountInputBodyDto,
  ErrorResponseDto,
} from '@/sdk/accounts/api';
import { AccountsService } from './accounts.service';

interface FindAllParams {
  page?: string;
  perPage?: string;
  id?: string;
  name?: string;
  corporateName?: string;
  fantasyName?: string;
  segment?: string;
  document?: string;
  documentType?: string;
  domain?: string;
  email?: string;
  status?: string;
}

export function useAccounts() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [accounts, setAccounts] = useState<any>(null);
  const [account, setAccount] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await AccountsService.findAll({
        ...params,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setAccounts(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const findById = async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await AccountsService.findById(id);
      setAccount(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateAccountInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await AccountsService.create(data);
      setAccount(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateAccountInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await AccountsService.update(id, data);
      setAccount(result);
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
    accounts,
    account,
    findAll,
    findById,
    create,
    update,
  };
}
