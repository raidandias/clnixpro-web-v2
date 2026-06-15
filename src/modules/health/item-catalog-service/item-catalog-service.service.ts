import { ItemCatalogServiceApi } from '@/sdk/api';
import type {
  CreateItemCatalogServiceInputBodyDto,
  CreateItemCatalogServiceOutputDto,
  FindAllItemCatalogServiceOutputDto,
  FindOneItemCatalogServiceOutputDto,
  UpdateItemCatalogServiceInputBodyDto,
  UpdateItemCatalogServiceOutputDto,
} from '@/sdk/health-items/api';
import { formatCurrencyFloat } from '@/utils/currency';

interface FindAllParams {
  page: string;
  perPage: string;
  id?: string;
  itemId?: string;
  accountId?: string;
  name?: string;
}

const ItemCatalogServiceService = {
  findAll: async (
    params: FindAllParams,
  ): Promise<FindAllItemCatalogServiceOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response =
      await ItemCatalogServiceApi.itemCatalogServiceControllerFindAll(
        page,
        perPage,
        filters.id,
        filters.itemId,
        filters.accountId,
        filters.name,
      );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneItemCatalogServiceOutputDto> => {
    const response =
      await ItemCatalogServiceApi.itemCatalogServiceControllerFindOne(id);
    return response.data;
  },

  create: async (
    data: Omit<CreateItemCatalogServiceInputBodyDto, 'price' | 'costPrice'> & {
      price: string;
      costPrice: string;
    },
  ): Promise<CreateItemCatalogServiceOutputDto> => {
    const formattedPayload = {
      ...data,
      price: formatCurrencyFloat(data.price),
      costPrice: formatCurrencyFloat(data.costPrice),
    };
    const response =
      await ItemCatalogServiceApi.itemCatalogServiceControllerCreate(
        formattedPayload,
      );
    return response.data;
  },

  update: async (
    id: string,
    data: Omit<UpdateItemCatalogServiceInputBodyDto, 'price' | 'costPrice'> & {
      price: string;
      costPrice: string;
    },
  ): Promise<UpdateItemCatalogServiceOutputDto> => {
    const formattedPayload = {
      ...data,
      price: formatCurrencyFloat(data.price),
      costPrice: formatCurrencyFloat(data.costPrice),
    };

    const response =
      await ItemCatalogServiceApi.itemCatalogServiceControllerUpdate(
        id,
        formattedPayload,
      );
    return response.data;
  },
};

export default ItemCatalogServiceService;
