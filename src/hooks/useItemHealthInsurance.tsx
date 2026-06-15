import { useCallback, useState } from 'react';
import { useService } from './useService';
import ItemHealthInsuranceService from '@/service/ItemHealthInsuranceService';
import type {
  CreateItemHealthInsuranceInputBodyArrayDto,
  FindAllItemHealthInsuranceOutputDto,
  FindOneItemHealthInsuranceOutputDto,
  UpdateItemHealthInsuranceInputBodyDto,
} from '@/sdk/health-items/api';

interface UseItemHealthInsuranceReturn {
  // Data states
  itemHealthInsurances: FindAllItemHealthInsuranceOutputDto | null;
  itemHealthInsurance: FindOneItemHealthInsuranceOutputDto | null;
  loading: boolean;
  error: Error | null;

  // Actions
  findAll: (params: Parameters<typeof ItemHealthInsuranceService.findAll>[0]) => Promise<void>;
  findOne: (id: string) => Promise<void>;
  create: (data: CreateItemHealthInsuranceInputBodyArrayDto) => Promise<void>;
  update: (id: string, data: UpdateItemHealthInsuranceInputBodyDto) => Promise<void>;
}

export function useItemHealthInsurance(): UseItemHealthInsuranceReturn {
  // States for different data types
  const [itemHealthInsurances, setItemHealthInsurances] = useState<FindAllItemHealthInsuranceOutputDto | null>(null);
  const [itemHealthInsurance, setItemHealthInsurance] = useState<FindOneItemHealthInsuranceOutputDto | null>(null);

  // Use generic service hook
  const { loading, error, findAll: genericFindAll, findOne: genericFindOne, create: genericCreate, update: genericUpdate, remove: genericRemove } = useService<FindAllItemHealthInsuranceOutputDto>();

  // Implement specific methods
  const findAll = useCallback(async (params: Parameters<typeof ItemHealthInsuranceService.findAll>[0]) => {
    const result = await genericFindAll(() => ItemHealthInsuranceService.findAll(params));
    setItemHealthInsurances(result);
  }, [genericFindAll]);

  const findOne = useCallback(async (id: string) => {
    const result = await genericFindOne(() => ItemHealthInsuranceService.findOne(id));
    setItemHealthInsurance(result);
  }, [genericFindOne]);

  const create = useCallback(async (data: CreateItemHealthInsuranceInputBodyArrayDto) => {
    const formattedData = data.data.map(item => ({
      ...item,
      paymentValue: item.paymentValue
    }));
    const result = await genericCreate(() => ItemHealthInsuranceService.create({ data: formattedData }));
    setItemHealthInsurance(result);
  }, [genericCreate]);

  const update = useCallback(async (id: string, data: UpdateItemHealthInsuranceInputBodyDto) => {
    const result = await genericUpdate(() => ItemHealthInsuranceService.update(id, { ...data, paymentValue: Number(data.paymentValue) }));
    setItemHealthInsurance(result);
  }, [genericUpdate]);

  return {
    itemHealthInsurances,
    itemHealthInsurance,
    loading,
    error,
    findAll,
    findOne,
    create,
    update,
  };
}

export default useItemHealthInsurance;
