import { useCallback, useState } from 'react';
import { useService } from '../../../hooks/useService';
import ItemCatalogExamService from './item-catalog-exam.service';
import { useItem } from '@/modules/health/item/use-item.hook';
import type {
  CreateItemCatalogExamInputBodyDto,
  FindAllItemCatalogExamOutputDto,
  FindOneItemCatalogExamOutputDto,
  UpdateItemCatalogExamInputBodyDto,
  CreateItemInputBodyDto,
} from '@/sdk/health-items/api';

interface UseItemCatalogExamReturn {
  // Data states
  exams: FindAllItemCatalogExamOutputDto | null;
  exam: FindOneItemCatalogExamOutputDto | null;
  loading: boolean;
  error: Error | null;

  // Actions
  findAll: (params: Parameters<typeof ItemCatalogExamService.findAll>[0]) => Promise<void>;
  findOne: (id: string) => Promise<void>;
  create: (data: CreateItemCatalogExamInputBodyDto) => Promise<FindOneItemCatalogExamOutputDto>;
  update: (id: string, data: UpdateItemCatalogExamInputBodyDto) => Promise<FindOneItemCatalogExamOutputDto>;
}

export function useItemCatalogExam(): UseItemCatalogExamReturn {
  // States for different data types
  const [exams, setExams] = useState<FindAllItemCatalogExamOutputDto | null>(null);
  const [exam, setExam] = useState<FindOneItemCatalogExamOutputDto | null>(null);

  // Use Item hook
  const { create: createItem } = useItem();

  // Use generic service hook
  const { loading, error, findAll: genericFindAll, findOne: genericFindOne, create: genericCreate, update: genericUpdate } = useService<FindAllItemCatalogExamOutputDto>();

  // Implement specific methods
  const findAll = useCallback(async (params: Parameters<typeof ItemCatalogExamService.findAll>[0]) => {
    const result = await genericFindAll(() => ItemCatalogExamService.findAll(params));
    if (result) {
      setExams(result);
    }
  }, [genericFindAll]);

  const findOne = useCallback(async (id: string) => {
    const result = await genericFindOne(() => ItemCatalogExamService.findOne(id));
    setExam(result);
  }, [genericFindOne]);

  const create = useCallback(async (data: CreateItemCatalogExamInputBodyDto) => {
    // Primeiro criar o Item
    const itemData: CreateItemInputBodyDto = {
      name: data.name,
      description: data.description,
      category: 'EXAM',
      accountId: data.accountId
    };

    // Criar o Item
    const item = await createItem(itemData);

    // Criar o ExamCatalog com o itemId
    const formattedData = {
      ...data,
      itemId: item.id,
      price: data.price.toString(),
      costPrice: data.costPrice.toString()
    };

    const result = await genericCreate(() => ItemCatalogExamService.create(formattedData));
    setExam(result);
    return result;
  }, [genericCreate, createItem]);

  const update = useCallback(async (id: string, data: UpdateItemCatalogExamInputBodyDto) => {
    const formattedData = {
      ...data,
      price: data.price.toString(),
      costPrice: data.costPrice.toString()
    };
    const result = await genericUpdate(() => ItemCatalogExamService.update(id, formattedData));
    setExam(result);
    return result;
  }, [genericUpdate]);

  return {
    // Data states
    exams,
    exam,
    loading,
    error,

    // Actions
    findAll,
    findOne,
    create,
    update
  };
}
