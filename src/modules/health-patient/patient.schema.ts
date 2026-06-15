import * as yup from 'yup';

export const patientSchema = yup.object().shape({
  userId: yup
    .string()
    .trim()
    .required('Usuário é obrigatório')
    .uuid('ID de usuário inválido'),
  accountId: yup
    .string()
    .trim()
    .required('Conta é obrigatória')
    .uuid('ID de conta inválido'),
});
