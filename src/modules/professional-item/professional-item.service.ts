import { ProfessionalItemApi } from '@/sdk/api';
import type {
  CreateProfessionalItemInputBodyDto,
  CreateProfessionalItemOutputDto,
  FindAllProfessionalItemOutputDto,
  FindOneProfessionalItemOutputDto,
  UpdateProfessionalItemInputBodyDto,
  UpdateProfessionalItemOutputDto,
} from '@/sdk/professionals/api';
import { formatCurrencyFloat } from '@/utils/currency';

interface FindAllParams {
  page: string;
  perPage: string;
  itemId?: string;
  accountId?: string;
  itemCatalogId?: string;
  professionalId?: string;
  paymentValue?: number;
}

const ProfessionalItemService = {
  findAll: async (
    params: FindAllParams,
  ): Promise<FindAllProfessionalItemOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response =
      await ProfessionalItemApi.professionalItemControllerFindAll(
        Number(page),
        Number(perPage),
        filters.professionalId,
        filters.itemId,
        filters.itemCatalogId,
      );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneProfessionalItemOutputDto> => {
    const response =
      await ProfessionalItemApi.professionalItemControllerFindOne(id);
    return response.data;
  },

  create: async (
    data: CreateProfessionalItemInputBodyDto,
  ): Promise<CreateProfessionalItemOutputDto> => {
    const formattedData: CreateProfessionalItemInputBodyDto = {
      ...data,
      valuePayment: data.valuePayment
        ? formatCurrencyFloat(data.valuePayment.toString()).toString()
        : '0.0',
      percentageValue: data.percentageValue
        ? formatCurrencyFloat(data.percentageValue.toString()).toString()
        : '0.0',
    };

    const response =
      await ProfessionalItemApi.professionalItemControllerCreate(formattedData);
    return response.data;
  },

  update: async (
    id: string,
    data: UpdateProfessionalItemInputBodyDto,
  ): Promise<UpdateProfessionalItemOutputDto> => {
    const formattedData: UpdateProfessionalItemInputBodyDto = {
      ...data,
      valuePayment: data.valuePayment
        ? formatCurrencyFloat(data.valuePayment.toString()).toString()
        : '0.0',
      percentageValue: data.percentageValue
        ? formatCurrencyFloat(data.percentageValue.toString()).toString()
        : '0.0',
    };

    const response = await ProfessionalItemApi.professionalItemControllerUpdate(
      id,
      formattedData,
    );
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await ProfessionalItemApi.professionalItemControllerRemove(id);
  },
};

export default ProfessionalItemService;
