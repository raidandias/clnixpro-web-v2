import { useState } from 'react';
import type {
  CreateBenefitInputBodyDto,
  UpdateBenefitInputBodyDto,
  ErrorResponseDto,
} from '@/sdk/benefits/api';
import { BenefitService } from './benefits.service';

interface FindAllParams {
  page?: string;
  perPage?: string;
  accountId?: string;
  name?: string;
}

export function useBenefit() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [benefits, setBenefits] = useState<any>(null);
  const [benefit, setBenefit] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await BenefitService.findAll({
        accountId: params?.accountId,
        name: params?.name,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setBenefits(result);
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
      const result = await BenefitService.findById(id);
      setBenefit(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateBenefitInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await BenefitService.create(data);
      setBenefit(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateBenefitInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await BenefitService.update(id, data);
      setBenefit(result);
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
    setError(null);
    try {
      const result = await BenefitService.remove(id);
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
    benefits,
    benefit,
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
