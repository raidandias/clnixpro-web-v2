import type {
  CreateScheduleInputBodyDto,
  UpdateScheduleInputBodyDto,
  ScheduleStatus,
} from '@/sdk/schedule';
import { scheduleAPI } from '@/sdk/api';

interface FindAllParams {
  page?: number;
  perPage?: number;
  accountId?: string;
  hostProfessionalId?: string;
  patientId?: string;
  status?: ScheduleStatus;
}

export const ScheduleService = {
  async findAll(params?: FindAllParams) {
    const response = await scheduleAPI.scheduleControllerFindAll(
      params?.accountId,
      params?.hostProfessionalId,
      params?.patientId,
      params?.status,
      params?.page,
      params?.perPage,
    );
    return response.data;
  },

  async findById(id: string) {
    const response = await scheduleAPI.scheduleControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateScheduleInputBodyDto) {
    const response = await scheduleAPI.scheduleControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateScheduleInputBodyDto) {
    const response = await scheduleAPI.scheduleControllerUpdate(id, data);
    return response.data;
  },

  async remove(id: string) {
    const response = await scheduleAPI.scheduleControllerDelete(id);
    return response.data;
  },
};
