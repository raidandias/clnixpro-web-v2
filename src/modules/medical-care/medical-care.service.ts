import type {
  CreateHealthMedicalCareInputBodyDto,
  UpdateHealthMedicalCareInputBodyDto,
  HealthMedicalCareControllerFindAllStatusEnum,
} from '@/sdk/medical-care/api';
import { APIHealthMedicalCareApi } from '@/sdk/medical-care';
import apiInterceptorInstance from '@/sdk/interceptor';

// Instancia o cliente de API LOCALMENTE (sem editar src/sdk/api.ts) para
// evitar conflitos com a integracao global posterior.
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const medicalCareAPI = new APIHealthMedicalCareApi(
  undefined,
  apiUrl,
  apiInterceptorInstance,
);

interface FindAllParams {
  page?: number;
  perPage?: number;
  accountId?: string;
  professionalId?: string;
  patientId?: string;
  scheduleId?: string;
  status?: HealthMedicalCareControllerFindAllStatusEnum;
}

export const MedicalCareService = {
  async findAll(params?: FindAllParams) {
    const response = await medicalCareAPI.healthMedicalCareControllerFindAll(
      params?.page ?? 1,
      params?.perPage ?? 20,
      params?.accountId,
      params?.professionalId,
      params?.patientId,
      params?.scheduleId,
      params?.status,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await medicalCareAPI.healthMedicalCareControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateHealthMedicalCareInputBodyDto) {
    const response = await medicalCareAPI.healthMedicalCareControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateHealthMedicalCareInputBodyDto) {
    const response = await medicalCareAPI.healthMedicalCareControllerUpdate(
      id,
      data,
    );
    return response.data;
  },

  async remove(id: string) {
    const response = await medicalCareAPI.healthMedicalCareControllerDelete(id);
    return response.data;
  },
};
