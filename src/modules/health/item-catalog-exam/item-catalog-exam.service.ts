import { ItemCatalogExamApi } from '@/sdk/api';
import type {
  CreateItemCatalogExamInputBodyDto,
  FindAllItemCatalogExamOutputDto,
  FindOneItemCatalogExamOutputDto,
  UpdateItemCatalogExamInputBodyDto,
} from '@/sdk/health-items/api';
import { formatCurrencyFloat } from '@/utils/currency';

interface FindAllParams {
  page: string;
  perPage: string;
  id?: string;
  itemId?: string;
  accountId?: string;
  name?: string;
  typeExam?: string;
}

const ItemCatalogExamService = {
  findAll: async (
    params: FindAllParams,
  ): Promise<FindAllItemCatalogExamOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response = await ItemCatalogExamApi.itemCatalogExamControllerFindAll(
      page,
      perPage,
      filters.id,
      filters.itemId,
      filters.accountId,
      filters.name,
      filters.typeExam,
    );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneItemCatalogExamOutputDto> => {
    const response =
      await ItemCatalogExamApi.itemCatalogExamControllerFindOne(id);
    return response.data;
  },

  create: async (
    data: Omit<CreateItemCatalogExamInputBodyDto, 'price' | 'costPrice'> & {
      price: string;
      costPrice: string;
    },
  ): Promise<FindOneItemCatalogExamOutputDto> => {
    const formattedPayload = {
      ...data,
      price: formatCurrencyFloat(data.price),
      costPrice: formatCurrencyFloat(data.costPrice),
    };

    const response =
      await ItemCatalogExamApi.itemCatalogExamControllerCreate(
        formattedPayload,
      );

    return response.data;
  },

  update: async (
    id: string,
    data: Omit<UpdateItemCatalogExamInputBodyDto, 'price' | 'costPrice'> & {
      price: string;
      costPrice: string;
    },
  ): Promise<FindOneItemCatalogExamOutputDto> => {
    const formattedPayload = {
      ...data,
      price: formatCurrencyFloat(data.price),
      costPrice: formatCurrencyFloat(data.costPrice),
    };

    const response = await ItemCatalogExamApi.itemCatalogExamControllerUpdate(
      id,
      formattedPayload,
    );
    return response.data;
  },
};

export default ItemCatalogExamService;
