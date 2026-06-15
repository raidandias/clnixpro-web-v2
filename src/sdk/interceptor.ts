import { getCookie } from '@/utils/cookieManager';
import { notifyError } from '@/utils/notify';
import axios, {
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import Cookies from 'js-cookie';
const apiUrl = process.env.NEXT_PUBLIC_API_BASE_PATH;

// Crie uma instância Axios personalizada
const apiInterceptorInstance: AxiosInstance = axios.create({
  baseURL: apiUrl, // Substitua pela URL da sua API
});

// Interceptor para solicitações
apiInterceptorInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getCookie('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Realize as ações de interceptação aqui, se  necessário
    // Por exemplo, você pode adicionar headers personalizados
    // config.headers['Authorization'] = 'Bearer seu-token-aqui';
    return config;
  },
  (error: any) => {
    return Promise.reject(error);
  },
);

// Interceptor para respostas
apiInterceptorInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Realize as ações de interceptação na resposta aqui, se necessário
    return response;
  },
  (error: any) => {
    // Tratamento específico para diferentes tipos de erro
    if (!error.response) {
      // Erro de rede ou servidor não alcançável
      notifyError(
        'Não foi possível conectar ao servidor. Verifique sua conexão.',
      );
    } else {
      switch (error.response.status) {
        case 401:
          notifyError('Sessão expirada. Por favor, faça login novamente.');
          // Opcional: Redirecionar para página de login ou limpar cookies
          Cookies.remove('token');
          break;
        case 403:
          notifyError('Você não tem permissão para acessar este recurso.');
          break;
        case 404:
          notifyError('Recurso não encontrado.');
          break;
        case 422:
          notifyError('Dados inválidos. Verifique as informações enviadas.');
          break;
        case 500:
          notifyError('Erro interno do servidor. Tente novamente mais tarde.');
          break;
        default:
          notifyError('Ocorreu um erro inesperado. Tente novamente.');
      }
    }

    return Promise.reject(error);
  },
);

export default apiInterceptorInstance;
