import type {
  CreateOrderInputBodyDto,
  UpdateOrderInputBodyDto,
  OrderControllerFindAllStatusEnum,
} from '@/sdk/orders/api';
import { APIOrderApi } from '@/sdk/orders';
import apiInterceptorInstance from '@/sdk/interceptor';

// Cliente de API instanciado localmente para evitar conflito com src/sdk/api.ts.
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const orderApi = new APIOrderApi(undefined, apiUrl, apiInterceptorInstance);

interface FindAllParams {
  accountId?: string;
  patientId?: string;
  healthInsuranceId?: string;
  status?: OrderControllerFindAllStatusEnum;
  page?: number;
  perPage?: number;
}

export const OrderService = {
  async findAll(params?: FindAllParams) {
    const response = await orderApi.orderControllerFindAll(
      params?.accountId,
      params?.patientId,
      params?.healthInsuranceId,
      params?.status,
      params?.page ?? 1,
      params?.perPage ?? 20,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await orderApi.orderControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateOrderInputBodyDto) {
    const response = await orderApi.orderControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateOrderInputBodyDto) {
    const response = await orderApi.orderControllerUpdate(id, data);
    return response.data;
  },

  async remove(id: string) {
    const response = await orderApi.orderControllerDelete(id);
    return response.data;
  },
};
