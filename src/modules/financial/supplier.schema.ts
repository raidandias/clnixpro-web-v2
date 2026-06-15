import * as yup from 'yup';

export const supplierSchema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .required('Nome é obrigatório')
    .min(2, 'O nome deve ter ao menos 2 caracteres')
    .max(120, 'O nome deve ter no máximo 120 caracteres'),
  email: yup
    .string()
    .trim()
    .email('E-mail inválido')
    .max(160, 'O e-mail deve ter no máximo 160 caracteres')
    .nullable()
    .transform((value) => (value === '' ? null : value)),
  phone: yup
    .string()
    .trim()
    .max(30, 'O telefone deve ter no máximo 30 caracteres')
    .nullable()
    .transform((value) => (value === '' ? null : value)),
});
