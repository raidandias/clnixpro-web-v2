import * as yup from 'yup';

// O cadastro de paciente cria o USUÁRIO (pessoa) e depois vincula como paciente.
// Por isso validamos os dados da pessoa — nunca um ID digitado.
export const patientSchema = yup.object().shape({
  name: yup.string().trim().required('Nome é obrigatório'),
  email: yup
    .string()
    .trim()
    .required('E-mail é obrigatório')
    .email('E-mail inválido'),
  password: yup.string().when('$isEdit', {
    is: true,
    then: (schema) => schema.notRequired(),
    otherwise: (schema) =>
      schema.required('Senha é obrigatória').min(6, 'Mínimo de 6 caracteres'),
  }),
  dateOfBirth: yup.string().notRequired(),
  countryCodePhone: yup.string().notRequired(),
  areaCodePhone: yup.string().notRequired(),
  phoneNumber: yup.string().notRequired(),
  // Preenchido automaticamente a partir do token (conta logada).
  accountId: yup.string().trim().required('Conta é obrigatória'),
});
