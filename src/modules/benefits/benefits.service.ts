import type {
  CreateBenefitInputBodyDto,
  UpdateBenefitInputBodyDto,
} from '@/sdk/benefits/api';
import { APIBenefitApi } from '@/sdk/benefits';
import apiInterceptorInstance from '@/sdk/interceptor';

// Cliente de API instanciado localmente para evitar editar o sdk/api.ts compartilhado.
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const benefitAPI = new APIBenefitApi(undefined, apiUrl, apiInterceptorInstance);

interface FindAllParams {
  page?: number;
  perPage?: number;
  accountId?: string;
  name?: string;
}

export const BenefitService = {
  async findAll(params?: FindAllParams) {
    const response = await benefitAPI.benefitControllerFindAll(
      params?.page ?? 1,
      params?.perPage ?? 20,
      params?.accountId,
      params?.name,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await benefitAPI.benefitControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateBenefitInputBodyDto) {
    const response = await benefitAPI.benefitControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateBenefitInputBodyDto) {
    const response = await benefitAPI.benefitControllerUpdate(id, data);
    return response.data;
  },

  async remove(id: string) {
    const response = await benefitAPI.benefitControllerDelete(id);
    return response.data;
  },
};
