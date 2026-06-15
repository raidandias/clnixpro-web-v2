import { ItemCatalogProductApi } from '@/sdk/api';
import type {
  CreateItemCatalogProductInputBodyDto,
  CreateItemCatalogProductOutputDto,
  FindAllItemCatalogProductOutputDto,
  FindOneItemCatalogProductOutputDto,
  UpdateItemCatalogProductInputBodyDto,
  UpdateItemCatalogProductOutputDto,
} from '@/sdk/health-items/api';
import { formatCurrencyFloat } from '@/utils/currency';

interface FindAllParams {
  page: string;
  perPage: string;
  id?: string;
  itemId?: string;
  accountId?: string;
  name?: string;
  title?: string;
  description?: string;
  price?: number;
  costPrice?: number;
  manufacturer?: string;
  expiryAt?: string;
}

const ItemProductService = {
  findAll: async (
    params: FindAllParams,
  ): Promise<FindAllItemCatalogProductOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response =
      await ItemCatalogProductApi.itemCatalogProductControllerFindAll(
        page,
        perPage,
        filters.id,
        filters.itemId,
        filters.accountId,
        filters.name,
        filters.title,
        filters.description,
        filters.price,
        filters.costPrice,
        filters.manufacturer,
        filters.expiryAt,
      );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneItemCatalogProductOutputDto> => {
    const response =
      await ItemCatalogProductApi.itemCatalogProductControllerFindOne(id);
    return response.data;
  },

  create: async (
    data: Omit<CreateItemCatalogProductInputBodyDto, 'price' | 'costPrice'> & {
      price: string;
      costPrice: string;
    },
  ): Promise<CreateItemCatalogProductOutputDto> => {
    const formattedPayload = {
      ...data,
      price: formatCurrencyFloat(data.price),
      costPrice: formatCurrencyFloat(data.costPrice),
    };

    const response =
      await ItemCatalogProductApi.itemCatalogProductControllerCreate(
        formattedPayload,
      );
    return response.data;
  },

  update: async (
    id: string,
    data: Omit<UpdateItemCatalogProductInputBodyDto, 'price' | 'costPrice'> & {
      price: string;
      costPrice: string;
    },
  ): Promise<UpdateItemCatalogProductOutputDto> => {
    const formattedPayload = {
      ...data,
      price: formatCurrencyFloat(data.price),
      costPrice: formatCurrencyFloat(data.costPrice),
    };

    const response =
      await ItemCatalogProductApi.itemCatalogProductControllerUpdate(
        id,
        formattedPayload,
      );
    return response.data;
  },
};

export default ItemProductService;
