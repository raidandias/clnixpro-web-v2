import { useState } from 'react';
import type {
  CreateHealthMedicalCareInputBodyDto,
  UpdateHealthMedicalCareInputBodyDto,
  ErrorResponseDto,
  HealthMedicalCareControllerFindAllStatusEnum,
} from '@/sdk/medical-care/api';
import { MedicalCareService } from './medical-care.service';

interface FindAllParams {
  page?: string;
  perPage?: string;
  accountId?: string;
  professionalId?: string;
  patientId?: string;
  scheduleId?: string;
  status?: HealthMedicalCareControllerFindAllStatusEnum;
}

export function useMedicalCare() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [medicalCares, setMedicalCares] = useState<any>(null);
  const [medicalCare, setMedicalCare] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await MedicalCareService.findAll({
        ...params,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setMedicalCares(result);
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
      const result = await MedicalCareService.findById(id);
      setMedicalCare(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateHealthMedicalCareInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await MedicalCareService.create(data);
      setMedicalCare(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (
    id: string,
    data: UpdateHealthMedicalCareInputBodyDto,
  ) => {
    setLoading(true);
    setError(null);
    try {
      const result = await MedicalCareService.update(id, data);
      setMedicalCare(result);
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
      const result = await MedicalCareService.remove(id);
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
    medicalCares,
    medicalCare,
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
