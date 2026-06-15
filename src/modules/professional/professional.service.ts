import type {
  CreateProfessionalWithUserInputBodyDto,
  UpdateProfessionalInputBodyDto,
} from '@/sdk/professionals/api';
import { APIProfessionalApi } from '@/sdk/professionals';
import apiInterceptorInstance from '@/sdk/interceptor';

const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const professionalAPI = new APIProfessionalApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

interface FindAllParams {
  page?: number;
  perPage?: number;
  accountId?: string;
  ocupation?: string;
  userName?: string;
  orderBy?: string;
  orderRule?: 'asc' | 'desc';
}

export const ProfessionalService = {
  async findAll(params?: FindAllParams) {
    const response = await professionalAPI.professionalControllerFindAll(
      params?.accountId,
      params?.ocupation,
      params?.userName,
      params?.page,
      params?.perPage,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await professionalAPI.professionalControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateProfessionalWithUserInputBodyDto) {
    const response =
      await professionalAPI.professionalControllerCreateWithUser(data);
    return response.data;
  },

  async update(id: string, data: UpdateProfessionalInputBodyDto) {
    const response = await professionalAPI.professionalControllerUpdate(
      id,
      data,
    );
    return response.data;
  },

  async remove(id: string) {
    const response = await professionalAPI.professionalControllerDelete(id);
    return response.data;
  },
};
