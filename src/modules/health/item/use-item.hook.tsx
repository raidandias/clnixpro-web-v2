import { useCallback } from 'react';
import ItemService from './item.service';
import { useService } from '../../../hooks/useService';
import { useItemStore } from './item.store';

import type {
  CreateItemInputBodyDto,
  CreateItemOutputDto,
  FindAllItemOutputDto,
  FindOneItemOutputDto,
  UpdateItemInputBodyDto
} from '../../../sdk/health-items/api';

interface UseItemReturn {
  // Data states
  items: FindAllItemOutputDto | null;
  item: FindOneItemOutputDto | null;
  loading: boolean;
  error: Error | null;

  // Actions
  findAll: (params: Parameters<typeof ItemService.findAll>[0]) => Promise<void>;
  findOne: (id: string) => Promise<FindOneItemOutputDto>;
  create: (data: CreateItemInputBodyDto) => Promise<CreateItemOutputDto>;
  update: (id: string, data: UpdateItemInputBodyDto) => Promise<FindOneItemOutputDto>;
}

export function useItem(): UseItemReturn {
  // Use Zustand store
  const { items, setItems, selectedItem: item, setSelectedItem: setItem } = useItemStore();

  // Use generic service hook
  const {
    loading,
    error,
    findAll: genericFindAll,
    findOne: genericFindOne,
    create: genericCreate,
    update: genericUpdate
  } = useService<FindAllItemOutputDto>();

  // Implement specific methods
  const findAll = useCallback(async (params: Parameters<typeof ItemService.findAll>[0]) => {
    const result = await genericFindAll(() => ItemService.findAll(params));
    setItems(result);
  }, [genericFindAll, setItems]);

  const findOne = useCallback(async (id: string) => {
    const result = await genericFindOne(() => ItemService.findOne(id));
    setItem(result);
    return result;
  }, [genericFindOne, setItem]);

  const create = useCallback(async (data: CreateItemInputBodyDto) => {
    const result = await genericCreate(() => ItemService.create(data));
    // O item recém-criado ainda não traz `itemCatalog`; guardamos como selecionado.
    setItem(result as unknown as FindOneItemOutputDto);
    return result;
  }, [genericCreate, setItem]);

  const update = useCallback(async (id: string, data: UpdateItemInputBodyDto) => {
    const result = await genericUpdate(() => ItemService.update(id, data));
    setItem(result);
    return result;
  }, [genericUpdate, setItem]);

  return {
    // Data states
    items,
    item,
    loading,
    error,

    // Actions
    findAll,
    findOne,
    create,
    update
  };
}
