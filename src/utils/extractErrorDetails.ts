import { AxiosError } from 'axios';
// Ajuste o caminho conforme necessário

interface ErrorFields {
  [key: string]: string[];
}

interface ErrorDetails {
  message?: string;
  fields?: ErrorFields;
}

interface ErrorResponseDto {
  error?: ErrorDetails;
  statusCode: number;
  timestamp: string;
  path: string;
}

// Função utilitária para extrair detalhes do erro
export const extractErrorDetails = (
  error: unknown,
): ErrorResponseDto | null => {
  if (typeof error === 'object' && error !== null) {
    if ('isAxiosError' in error && (error as AxiosError).isAxiosError) {
      const axiosError = error as AxiosError<ErrorResponseDto>;
      if (axiosError.response && axiosError.response.data) {
        return axiosError.response.data;
      }
    } else if (
      'statusCode' in error &&
      'timestamp' in error &&
      'path' in error
    ) {
      return error as ErrorResponseDto;
    }
  }
  return null;
};
