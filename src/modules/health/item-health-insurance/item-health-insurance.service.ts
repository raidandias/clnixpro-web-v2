import { ItemHealthInsuranceApi } from '@/sdk/api';
import type {
  CreateItemHealthInsuranceInputBodyArrayDto,
  CreateItemHealthInsuranceInputBodyDto,
  CreateItemHealthInsuranceOutputDto,
  FindAllItemHealthInsuranceOutputDto,
  FindOneItemHealthInsuranceOutputDto,
  UpdateItemHealthInsuranceInputBodyDto,
  UpdateItemHealthInsuranceOutputDto,
} from '@/sdk/health-items/api';
import { formatCurrencyFloat } from '@/utils/currency';

interface FindAllParams {
  page: string;
  perPage: string;
  id?: string;
  itemId?: string;
  accountId?: string;
  itemCatalogId?: string;
  healthInsuranceId?: string;
  paymentValue?: number;
}

const ItemHealthInsuranceService = {
  findAll: async (
    params: FindAllParams,
  ): Promise<FindAllItemHealthInsuranceOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response =
      await ItemHealthInsuranceApi.itemHealthInsuranceControllerFindAll(
        page,
        perPage,
        filters.id,
        undefined,
        filters.itemId,
        filters.itemCatalogId,
        filters.healthInsuranceId,
        filters.paymentValue?.toString(),
      );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneItemHealthInsuranceOutputDto> => {
    const response =
      await ItemHealthInsuranceApi.itemHealthInsuranceControllerFindOne(id);
    return response.data;
  },

  create: async (
    data: CreateItemHealthInsuranceInputBodyArrayDto,
  ): Promise<CreateItemHealthInsuranceOutputDto> => {
    const formattedData = data.data.map((item) => ({
      ...item,
      paymentValue: formatCurrencyFloat(item.paymentValue.toString()),
    }));
    const response =
      await ItemHealthInsuranceApi.itemHealthInsuranceControllerCreate({
        data: formattedData,
      });
    return response.data[0];
  },

  update: async (
    id: string,
    data: UpdateItemHealthInsuranceInputBodyDto,
  ): Promise<UpdateItemHealthInsuranceOutputDto> => {
    const formattedData = {
      ...data,
      paymentValue: data.paymentValue
        ? formatCurrencyFloat(data.paymentValue.toString())
        : undefined,
    };
    const response =
      await ItemHealthInsuranceApi.itemHealthInsuranceControllerUpdate(
        id,
        formattedData,
      );
    return response.data;
  },

  delete: async (id: string): Promise<UpdateItemHealthInsuranceOutputDto> => {
    const response =
      await ItemHealthInsuranceApi.itemHealthInsuranceControllerUpdate(id, {
        deletedAt: new Date().toISOString(),
      });
    return response.data;
  },
};

export default ItemHealthInsuranceService;
