import type {
  CreateUserInputBodyDto,
  UpdateUserInputBodyDto,
} from '@/sdk/users/api';
import { APIUsersApi } from '@/sdk/users';
import apiInterceptorInstance from '@/sdk/interceptor';

// Instancia o cliente da API de usuarios localmente para nao depender (nem
// editar) o cliente global em src/sdk/api.ts.
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;
const usersApi = new APIUsersApi(undefined, apiUrl, apiInterceptorInstance);

/**
 * Recurso principal: User.
 *
 * A API de usuarios (src/sdk/users/api.ts) expoe as operacoes:
 *  - usersControllerCreate   -> create
 *  - usersControllerFindOne  -> findById
 *  - usersControllerUpdate   -> update
 *
 * Observacoes importantes do backend:
 *  - NAO ha endpoint de listagem (findAll) nem de exclusao (delete). Por isso o
 *    service nao expoe esses metodos e a listagem da tela trabalha com o estado
 *    local (registros carregados/criados/atualizados na sessao).
 *  - Sub-recursos secundarios (endereco, documentos e upload de foto) ficaram
 *    para depois; quando necessario basta usar os metodos
 *    usersControllerCreateAddress / usersControllerUpdateAddress /
 *    usersControllerCreateUserDocument / usersControllerUpdateUserDocument /
 *    usersControllerPhoto deste mesmo `usersApi`.
 */
export const UsersService = {
  async findById(id: string) {
    const response = await usersApi.usersControllerFindOne(id);
    return response.data;
  },

  async create(data: CreateUserInputBodyDto) {
    const response = await usersApi.usersControllerCreate(data);
    return response.data;
  },

  async update(id: string, data: UpdateUserInputBodyDto) {
    const response = await usersApi.usersControllerUpdate(id, data);
    return response.data;
  },
};
