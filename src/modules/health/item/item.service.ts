import { ItemAPI } from '@/sdk/api';
import type {
  CreateItemInputBodyDto,
  CreateItemOutputDto,
  FindAllItemOutputDto,
  FindOneItemOutputDto,
  UpdateItemInputBodyDto,
  UpdateItemOutputDto,
} from '@/sdk/health-items/api';

interface FindAllParams {
  page: string;
  perPage: string;
  id?: string;
  accountId?: string;
  name?: string;
  title?: string;
  description?: string;
  status?: string;
}

const ItemService = {
  findAll: async (params: FindAllParams): Promise<FindAllItemOutputDto> => {
    const { page, perPage, ...filters } = params;
    const response = await ItemAPI.itemControllerFindAll(
      page,
      perPage,
      filters.id,
      filters.accountId,
      filters.name,
      filters.title,
      filters.description,
    );
    return response.data;
  },

  findOne: async (id: string): Promise<FindOneItemOutputDto> => {
    const response = await ItemAPI.itemControllerFindOne(id);
    return response.data;
  },

  create: async (
    data: CreateItemInputBodyDto,
  ): Promise<CreateItemOutputDto> => {
    const response = await ItemAPI.itemControllerCreate(data);
    return response.data;
  },

  update: async (
    id: string,
    data: UpdateItemInputBodyDto,
  ): Promise<UpdateItemOutputDto> => {
    const response = await ItemAPI.itemControllerUpdate(id, data);
    return response.data;
  },
};

export default ItemService;
