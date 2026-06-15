import * as yup from 'yup';

/**
 * Schema do formulario de usuario.
 *
 * O campo `password` so e obrigatorio na criacao (a API de update nao o aceita).
 * Para reaproveitar o mesmo schema nos dois modos usamos o contexto do yup:
 * passamos `{ isEdit: boolean }` via `resolver`/`validate context`.
 */
export const userSchema = yup.object().shape({
  name: yup
    .string()
    .trim()
    .required('Nome e obrigatorio')
    .min(2, 'Nome deve ter ao menos 2 caracteres'),
  email: yup
    .string()
    .trim()
    .required('E-mail e obrigatorio')
    .email('E-mail invalido'),
  password: yup
    .string()
    .when('$isEdit', {
      is: true,
      then: (s) => s.optional(),
      otherwise: (s) =>
        s
          .required('Senha e obrigatoria')
          .min(6, 'Senha deve ter ao menos 6 caracteres'),
    }),
  countryCodePhone: yup.string().trim().optional(),
  areaCodePhone: yup.string().trim().optional(),
  phoneNumber: yup.string().trim().optional(),
  dateOfBirth: yup.string().trim().optional(),
});

export type UserFormValues = yup.InferType<typeof userSchema>;
