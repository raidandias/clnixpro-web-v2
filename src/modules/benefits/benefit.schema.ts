import * as yup from 'yup';

export const benefitSchema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .required('Nome é obrigatório')
    .min(2, 'Nome deve ter ao menos 2 caracteres'),
  description: yup
    .string()
    .trim()
    .required('Descrição é obrigatória')
    .min(2, 'Descrição deve ter ao menos 2 caracteres'),
  valuePrice: yup
    .number()
    .typeError('Valor deve ser um número')
    .required('Valor é obrigatório')
    .min(0, 'Valor deve ser maior ou igual a 0'),
});
