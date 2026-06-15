import { HealthInsuranceApi } from "@/sdk/api";
import {
  type CreateHealthInsuranceInputBodyDto,
  type CreateHealthInsuranceOutputDto,
  type FindAllHealthInsuranceOutputDto,
  type FindOneHealthInsuranceOutputDto,
  type UpdateHealthInsuranceInputBodyDto,
  type UpdateHealthInsuranceOutputDto,
  CreateHealthInsuranceInputBodyDtoTypeReturnEnum,
} from "@/sdk/health-insurances/api";

interface FindAllParams {
  page: string;
  perPage: string;
  id?: string;
  accountId?: string;
  name?: string;
  code?: string;
  active?: string;
}

const HealthInsuranceService = {
  findAll: async (params: FindAllParams): Promise<FindAllHealthInsuranceOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response = await HealthInsuranceApi.healthInsuranceControllerFindAll(
      page,
      perPage,
      filters.id,
      filters.accountId,
      filters.name,
      filters.code,
      filters.active,
    );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneHealthInsuranceOutputDto> => {
    const response = await HealthInsuranceApi.healthInsuranceControllerFindOne(id);
    return response.data;
  },

  create: async (data: CreateHealthInsuranceInputBodyDto): Promise<CreateHealthInsuranceOutputDto> => {
    // Ensure required fields are present
    if (!data.name || !data.flagCoperate === undefined || !data.costPrice ||
      !data.dateOfBirthday || !data.pathDocument || !data.pathLogo || !data.typeReturn) {
      throw new Error('Missing required fields for health insurance creation');
    }

    // Validate typeReturn is a valid enum value
    if (!Object.values(CreateHealthInsuranceInputBodyDtoTypeReturnEnum).includes(data.typeReturn)) {
      throw new Error('Invalid typeReturn value');
    }

    const response = await HealthInsuranceApi.healthInsuranceControllerCreate(data);
    return response.data;
  },

  update: async (
    id: string,
    data: UpdateHealthInsuranceInputBodyDto
  ): Promise<UpdateHealthInsuranceOutputDto> => {
    const response = await HealthInsuranceApi.healthInsuranceControllerUpdate(id, data);
    return response.data;
  },
};

export default HealthInsuranceService;
