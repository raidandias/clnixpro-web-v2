import axios from 'axios';
import { notifyError } from './notify';

// Criar uma instância do Axios com configurações base
const axiosInstance = axios.create();

// Adicionar interceptor de resposta
axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.message === 'Network Error') {
      notifyError(
        'Não foi possível conectar ao servidor. Verifique sua conexão.',
      );
      // Você pode adicionar aqui lógica para retry automático
    } else if (error.response?.status === 404) {
      notifyError('Recurso não encontrado');
    } else if (error.response?.status === 500) {
      notifyError('Erro interno do servidor');
    } else {
      notifyError('Ocorreu um erro inesperado');
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
