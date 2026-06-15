import type {
  CreateAccountInputBodyDto,
  UpdateAccountInputBodyDto,
} from '@/sdk/accounts/api';
import { APIAccountApi } from '@/sdk/accounts';
import apiInterceptorInstance from '@/sdk/interceptor';

// Cliente de API instanciado localmente para evitar editar o sdk/api.ts central.
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const accountApi = new APIAccountApi(undefined, apiUrl, apiInterceptorInstance);

interface FindAllParams {
  page?: number;
  perPage?: number;
  id?: string;
  name?: string;
  corporateName?: string;
  fantasyName?: string;
  segment?: string;
  document?: string;
  documentType?: string;
  domain?: string;
  email?: string;
  status?: string;
}

export const AccountsService = {
  async findAll(params?: FindAllParams) {
    const response = await accountApi.accountControllerFindAll(
      params?.page ? String(params.page) : '1',
      params?.perPage ? String(params.perPage) : '20',
      params?.id,
      params?.name,
      params?.corporateName,
      params?.fantasyName,
      params?.segment,
      params?.document,
      params?.documentType,
      params?.domain,
      params?.email,
      undefined, // street
      undefined, // state
      undefined, // city
      undefined, // neighborhood
      undefined, // country
      undefined, // zipCode
      undefined, // complement
      params?.status,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await accountApi.accountControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateAccountInputBodyDto) {
    const response = await accountApi.accountControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateAccountInputBodyDto) {
    const response = await accountApi.accountControllerUpdate(id, data);
    return response.data;
  },
};
