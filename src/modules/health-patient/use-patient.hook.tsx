import { useState } from 'react';
import type {
  CreatePatientInputBodyDto,
  ErrorResponseDto,
} from '@/sdk/health-patient/api';
import { PatientService } from './patient.service';

interface FindAllParams {
  page?: string;
  perPage?: string;
  id?: string;
  userId?: string;
  accountId?: string;
}

export function usePatient() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [patients, setPatients] = useState<any>(null);
  const [patient, setPatient] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await PatientService.findAll({
        ...params,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setPatients(result);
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
      const result = await PatientService.findById(id);
      setPatient(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreatePatientInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await PatientService.create(data);
      setPatient(result);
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
    patients,
    patient,
    findAll,
    findById,
    create,
  };
}
