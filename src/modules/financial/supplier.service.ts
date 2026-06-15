import type {
  CreateSupplierInputBodyDto,
  UpdateSupplierInputBodyDto,
} from '@/sdk/financial/api';
import { APISupplierApi } from '@/sdk/financial';
import apiInterceptorInstance from '@/sdk/interceptor';

// Instancia o cliente da API Financial localmente para evitar conflitos com
// o arquivo central src/sdk/api.ts. Quando a integração global for feita,
// basta exportar essa instância de lá.
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const supplierApi = new APISupplierApi(undefined, apiUrl, apiInterceptorInstance);

interface FindAllParams {
  accountId?: string;
  name?: string;
  page?: number;
  perPage?: number;
}

export const SupplierService = {
  async findAll(params?: FindAllParams) {
    const response = await supplierApi.supplierControllerFindAll(
      params?.accountId,
      params?.name,
      params?.page ?? 1,
      params?.perPage ?? 20,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await supplierApi.supplierControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateSupplierInputBodyDto) {
    const response = await supplierApi.supplierControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateSupplierInputBodyDto) {
    const response = await supplierApi.supplierControllerUpdate(id, data);
    return response.data;
  },

  async remove(id: string) {
    const response = await supplierApi.supplierControllerDelete(id);
    return response.data;
  },
};
