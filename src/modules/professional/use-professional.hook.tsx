import { useState } from 'react';
import type {
  CreateProfessionalWithUserInputBodyDto,
  UpdateProfessionalInputBodyDto,
  ErrorResponseDto,
} from '@/sdk/professionals/api';
import { ProfessionalService } from './professional.service';
import { formatDate } from '@/utils/date';

interface FindAllParams {
  page?: string;
  perPage?: string;
  accountId?: string;
  ocupation?: string;
  userName?: string;
  orderBy?: string;
  orderRule?: 'asc' | 'desc';
}

export function useProfessional() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [professionals, setProfessionals] = useState<any>(null);
  const [professional, setProfessional] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    try {
      const result = await ProfessionalService.findAll({
        ...params,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setProfessionals(result);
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
    try {
      const result = await ProfessionalService.findById(id);
      setProfessional(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateProfessionalWithUserInputBodyDto) => {
    setLoading(true);
    try {

      data.dateOfBirth
        ? formatDate(data.dateOfBirth)
        : undefined;

      const result = await ProfessionalService.create(data);
      setProfessional(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateProfessionalInputBodyDto) => {
    setLoading(true);
    try {

      const result = await ProfessionalService.update(id, data);
      setProfessional(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const remove = async (id: string) => {
    setLoading(true);
    try {
      const result = await ProfessionalService.remove(id);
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
    professionals,
    professional,
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
