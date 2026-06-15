import type { CreatePatientInputBodyDto } from '@/sdk/health-patient/api';
import { patientAPI } from '@/sdk/api';

interface FindAllParams {
  page?: number;
  perPage?: number;
  id?: string;
  userId?: string;
  accountId?: string;
}

export const PatientService = {
  async findAll(params?: FindAllParams) {
    const response = await patientAPI.patientControllerFindAll(
      params?.page ? String(params.page) : '1',
      params?.perPage ? String(params.perPage) : '20',
      params?.id,
      params?.userId,
      params?.accountId,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await patientAPI.patientControllerFindOne(id);
    return response.data;
  },

  async create(data: CreatePatientInputBodyDto) {
    const response = await patientAPI.patientControllerCreate(data);
    return response.data;
  },
};
