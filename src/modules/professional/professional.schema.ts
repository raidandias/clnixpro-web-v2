import * as yup from 'yup';
import { parse, isValid } from 'date-fns';

export const professionalSchema = yup.object().shape({
  name: yup.string().trim().required('Nome é obrigatório'),
  email: yup
    .string()
    .trim()
    .email('Email inválido')
    .required('Email é obrigatório'),
  // Em modo de edição a senha não é enviada ao back-end (o update aceita apenas
  // `ocupation`), portanto o campo é opcional/omitido. Na criação ela é
  // obrigatória. O modo é informado via `context.isEdit` no resolver.
  password: yup
    .string()
    .trim()
    .when('$isEdit', {
      is: true,
      then: (schema) => schema.notRequired(),
      otherwise: (schema) =>
        schema
          .required('Senha é obrigatória')
          .min(8, 'A senha deve ter no mínimo 8 caracteres')
          .matches(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9!@#$%^&*])/,
            'A senha deve conter pelo menos uma letra maiúscula, uma minúscula e um número ou caractere especial',
          ),
    }),
  ocupation: yup.string().trim().required('Ocupação é obrigatória'),
  dateOfBirth: yup
    .string()
    .trim()
    .required('Data de nascimento é obrigatória')
    .matches(
      /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d\d$/,
      'Data deve estar no formato dd/mm/yyyy',
    )
    .test('is-valid-date', 'Data de nascimento inválida', (value) => {
      if (!value) return false;
      const parsedDate = parse(value, 'dd/MM/yyyy', new Date());
      return isValid(parsedDate);
    }),
  countryCodePhone: yup
    .string()
    .matches(/^\+?[1-9]\d{0,2}$/, 'DDI inválido')
    .nullable(),
  areaCodePhone: yup
    .string()
    .matches(/^\d{2}$/, 'DDD inválido')
    .nullable(),
  phoneNumber: yup
    .string()
    .matches(/^\d{8,9}$/, 'Número de telefone inválido')
    .nullable(),
  photo: yup.string().trim().nullable(),
});
