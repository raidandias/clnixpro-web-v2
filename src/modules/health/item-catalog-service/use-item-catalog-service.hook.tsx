import { useCallback, useState } from 'react';
import { useService } from '../../../hooks/useService';
import ItemCatalogServiceService from './item-catalog-service.service';
import { useItem } from '@/modules/health/item/use-item.hook';
import type {
  CreateItemCatalogServiceInputBodyDto,
  CreateItemCatalogServiceOutputDto,
  FindAllItemCatalogServiceOutputDto,
  FindOneItemCatalogServiceOutputDto,
  UpdateItemCatalogServiceInputBodyDto,
  CreateItemInputBodyDto,
  UpdateItemCatalogServiceOutputDto,
} from '@/sdk/health-items/api';

interface UseItemCatalogServiceReturn {
  // Data states
  services: FindAllItemCatalogServiceOutputDto | null;
  service: FindOneItemCatalogServiceOutputDto
  | CreateItemCatalogServiceOutputDto
  | UpdateItemCatalogServiceOutputDto
  | null;
  loading: boolean;
  error: Error | null;

  // Actions
  findAll: (params: Parameters<typeof ItemCatalogServiceService.findAll>[0]) => Promise<void>;
  findOne: (id: string) => Promise<void>;
  create: (data: CreateItemCatalogServiceInputBodyDto) => Promise<CreateItemCatalogServiceOutputDto>;
  update: (id: string, data: UpdateItemCatalogServiceInputBodyDto) => Promise<UpdateItemCatalogServiceOutputDto>;
}

export function useItemCatalogService(): UseItemCatalogServiceReturn {
  // States for different data types
  const [services, setServices] = useState<FindAllItemCatalogServiceOutputDto | null>(null);
  const [service, setService] = useState<FindOneItemCatalogServiceOutputDto
    | CreateItemCatalogServiceOutputDto
    | UpdateItemCatalogServiceOutputDto
    | FindOneItemCatalogServiceOutputDto | null>(null);

  // Use Item hook
  const { create: createItem } = useItem();

  // Use generic service hook
  const { loading, error, findAll: genericFindAll, findOne: genericFindOne, create: genericCreate, update: genericUpdate } = useService<FindAllItemCatalogServiceOutputDto>();

  // Implement specific methods
  const findAll = useCallback(async (params: Parameters<typeof ItemCatalogServiceService.findAll>[0]) => {
    const result = await genericFindAll(() => ItemCatalogServiceService.findAll(params));
    setServices(result);
  }, [genericFindAll]);

  const findOne = useCallback(async (id: string) => {
    const result = await genericFindOne(() => ItemCatalogServiceService.findOne(id));
    setService(result);
  }, [genericFindOne]);

  const create = useCallback(async (data: CreateItemCatalogServiceInputBodyDto) => {
    // Primeiro criar o Item
    const itemData: CreateItemInputBodyDto = {
      name: data.name,
      description: data.description,
      category: 'SERVICE',
      accountId: data.accountId
    };

    // Criar o Item
    const item = await createItem(itemData);

    // Criar o ServiceCatalog com o itemId
    const formattedData = {
      ...data,
      itemId: item.id,
      price: data.price.toString(),
      costPrice: data.costPrice.toString()
    };

    const result = await genericCreate(() => ItemCatalogServiceService.create(formattedData));
    setService(result);
    return result;
  }, [genericCreate, createItem]);

  const update = useCallback(async (id: string, data: UpdateItemCatalogServiceInputBodyDto) => {
    const formattedData = {
      ...data,
      price: data.price.toString(),
      costPrice: data.costPrice.toString()
    };
    const result = await genericUpdate(() => ItemCatalogServiceService.update(id, formattedData));
    setService(result);
    return result;
  }, [genericUpdate]);

  return {
    // Data states
    services,
    service,
    loading,
    error,

    // Actions
    findAll,
    findOne,
    create,
    update
  };
}
