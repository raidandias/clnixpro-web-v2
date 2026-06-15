import { useCallback, useState } from 'react';
import { useService } from '../../../hooks/useService';

import { useItem } from '@/modules/health/item/use-item.hook';
import type {
  CreateItemCatalogProductInputBodyDto,
  FindAllItemCatalogProductOutputDto,
  FindOneItemCatalogProductOutputDto,
  UpdateItemCatalogProductInputBodyDto,
  CreateItemInputBodyDto,
  UpdateItemCatalogProductOutputDto,
  CreateItemCatalogProductOutputDto,
} from '@/sdk/health-items/api';
import ItemProductService from './item-product.service';

interface UseItemCatalogProductReturn {
  // Data states
  products: FindAllItemCatalogProductOutputDto | null;
  product: FindOneItemCatalogProductOutputDto
  | UpdateItemCatalogProductOutputDto
  | CreateItemCatalogProductOutputDto
  | null;
  loading: boolean;
  error: Error | null;

  // Actions
  findAll: (params: Parameters<typeof ItemProductService.findAll>[0]) => Promise<void>;
  findOne: (id: string) => Promise<void>;
  create: (data: CreateItemCatalogProductInputBodyDto) => Promise<FindOneItemCatalogProductOutputDto>;
  update: (id: string, data: UpdateItemCatalogProductInputBodyDto) => Promise<FindOneItemCatalogProductOutputDto>;
}

export function useItemCatalogProduct(): UseItemCatalogProductReturn {
  // States for different data types
  const [products, setProducts] = useState<FindAllItemCatalogProductOutputDto | null>(null);
  const [product, setProduct] = useState<FindOneItemCatalogProductOutputDto
    | UpdateItemCatalogProductOutputDto
    | CreateItemCatalogProductOutputDto
    | null>(null);

  // Use Item hook
  const { create: createItem } = useItem();

  // Use generic service hook
  const { loading, error, findAll: genericFindAll, findOne: genericFindOne, create: genericCreate, update: genericUpdate } = useService<FindAllItemCatalogProductOutputDto>();

  // Implement specific methods
  const findAll = useCallback(async (params: Parameters<typeof ItemProductService.findAll>[0]) => {
    const result = await genericFindAll(() => ItemProductService.findAll(params));
    setProducts(result);
  }, [genericFindAll]);

  const findOne = useCallback(async (id: string) => {
    const result = await genericFindOne(() => ItemProductService.findOne(id));
    setProduct(result);
  }, [genericFindOne]);

  const create = useCallback(async (data: CreateItemCatalogProductInputBodyDto) => {
    // Primeiro criar o Item
    const itemData: CreateItemInputBodyDto = {
      name: data.name,
      description: data.description,
      category: 'PRODUCT',
      accountId: data.accountId
    };

    // Criar o Item
    const item = await createItem(itemData);

    // Criar o ProductCatalog com o itemId
    const formattedData = {
      ...data,
      itemId: item.id,
      price: data.price.toString(),
      costPrice: data.costPrice.toString()
    };

    const result = await genericCreate(() => ItemProductService.create(formattedData));
    setProduct(result);
    return result;
  }, [genericCreate, createItem]);

  const update = useCallback(async (id: string, data: UpdateItemCatalogProductInputBodyDto) => {
    const formattedData = {
      ...data,
      price: data.price.toString(),
      costPrice: data.costPrice.toString()
    };
    const result = await genericUpdate(() => ItemProductService.update(id, formattedData));
    setProduct(result);
    return result;
  }, [genericUpdate]);

  return {
    // Data states
    products,
    product,
    loading,
    error,

    // Actions
    findAll,
    findOne,
    create,
    update
  };
}
