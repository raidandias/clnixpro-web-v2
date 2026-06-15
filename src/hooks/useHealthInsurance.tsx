import { useCallback, useState } from 'react';
import { useService } from './useService';
import HealthInsuranceService from '@/service/HealthInsuranceService';
import type {
  CreateHealthInsuranceInputBodyDto,
  FindAllHealthInsuranceOutputDto,
  FindOneHealthInsuranceOutputDto,
  UpdateHealthInsuranceInputBodyDto,
} from '@/sdk/health-insurances/api';

interface UseHealthInsuranceReturn {
  // Data states
  healthInsurances: FindAllHealthInsuranceOutputDto | null;
  healthInsurance: FindOneHealthInsuranceOutputDto | null;
  loading: boolean;
  error: Error | null;

  // Actions
  findAll: (params: Parameters<typeof HealthInsuranceService.findAll>[0]) => Promise<void>;
  findOne: (id: string) => Promise<void>;
  create: (data: CreateHealthInsuranceInputBodyDto) => Promise<void>;
  update: (id: string, data: UpdateHealthInsuranceInputBodyDto) => Promise<void>;
}

export function useHealthInsurance(): UseHealthInsuranceReturn {
  // States for different data types
  const [healthInsurances, setHealthInsurances] = useState<FindAllHealthInsuranceOutputDto | null>(null);
  const [healthInsurance, setHealthInsurance] = useState<FindOneHealthInsuranceOutputDto | null>(null);

  // Use generic service hook
  const { loading, error, findAll: genericFindAll, findOne: genericFindOne, create: genericCreate, update: genericUpdate } = useService<FindAllHealthInsuranceOutputDto>();

  // Implement specific methods
  const findAll = useCallback(async (params: Parameters<typeof HealthInsuranceService.findAll>[0]) => {
    const result = await genericFindAll(() => HealthInsuranceService.findAll(params));
    setHealthInsurances(result);
  }, [genericFindAll]);

  const findOne = useCallback(async (id: string) => {
    const result = await genericFindOne(() => HealthInsuranceService.findOne(id));
    setHealthInsurance(result);
  }, [genericFindOne]);

  const create = useCallback(async (data: CreateHealthInsuranceInputBodyDto) => {
    const result = await genericCreate(() => HealthInsuranceService.create(data));
    setHealthInsurance(result);
  }, [genericCreate]);

  const update = useCallback(async (id: string, data: UpdateHealthInsuranceInputBodyDto) => {
    const result = await genericUpdate(() => HealthInsuranceService.update(id, data));
    setHealthInsurance(result);
  }, [genericUpdate]);

  return {
    // Data states
    healthInsurances,
    healthInsurance,
    loading,
    error,

    // Actions
    findAll,
    findOne,
    create,
    update,
  };
}

export default useHealthInsurance;
