import { extractErrorDetails } from './extractErrorDetails';

type FormError = {
  [key: string]: string;
};

export const handleErrorForm = (
  error: unknown,
  notifyError: (message: string) => void,
  ...setters: React.Dispatch<React.SetStateAction<FormError>>[]
) => {
  const errorResponse = extractErrorDetails(error);
  if (errorResponse) {
    if (errorResponse.error?.message) {
      notifyError(errorResponse.error.message);
    } else if (errorResponse.error?.fields) {
      const fields = errorResponse.error.fields;
      const errorMessages: { [key: string]: string[] } = {};
      Object.keys(fields).forEach((field) => {
        const messages: string[] = fields[field];
        errorMessages[field] = messages.map((message) => `${message}\n`);
      });

      // Atualizar cada setter de estado com as mensagens de erro
      setters.forEach((setFormError) => {
        const errors: Partial<FormError> = {};
        Object.keys(errorMessages).forEach((field) => {
          if (errorMessages[field]) {
            errors[field] = errorMessages[field].join('');
          }
        });
        setFormError(
          (prevErrors) =>
            ({
              ...prevErrors,
              ...errors,
            }) as FormError,
        );
      });
    } else {
      notifyError('Erro desconhecido');
    }
  } else {
    notifyError('Erro desconhecido');
  }
};
