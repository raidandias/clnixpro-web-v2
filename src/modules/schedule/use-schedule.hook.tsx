import { useState } from 'react';
import type {
  CreateScheduleInputBodyDto,
  UpdateScheduleInputBodyDto,
  ErrorResponseDto,
  ScheduleStatus,
} from '@/sdk/schedule';
import { ScheduleService } from './schedule.service';

interface FindAllParams {
  page?: string;
  perPage?: string;
  accountId?: string;
  hostProfessionalId?: string;
  patientId?: string;
  status?: ScheduleStatus;
}

export function useSchedule() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorResponseDto | null>(null);
  const [schedules, setSchedules] = useState<any>(null);
  const [schedule, setSchedule] = useState<any>(null);

  const findAll = async (params?: FindAllParams) => {
    setLoading(true);
    setError(null);
    try {
      const result = await ScheduleService.findAll({
        ...params,
        page: params?.page ? parseInt(params.page, 10) : undefined,
        perPage: params?.perPage ? parseInt(params.perPage, 10) : undefined,
      });
      setSchedules(result);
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
      const result = await ScheduleService.findById(id);
      setSchedule(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const create = async (data: CreateScheduleInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await ScheduleService.create(data);
      setSchedule(result);
      return result;
    } catch (err: any) {
      setError(err.response?.data);
      throw err.response?.data;
    } finally {
      setLoading(false);
    }
  };

  const update = async (id: string, data: UpdateScheduleInputBodyDto) => {
    setLoading(true);
    setError(null);
    try {
      const result = await ScheduleService.update(id, data);
      setSchedule(result);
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
      const result = await ScheduleService.remove(id);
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
    schedules,
    schedule,
    findAll,
    findById,
    create,
    update,
    remove,
  };
}
