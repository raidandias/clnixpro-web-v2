import * as yup from 'yup';

// O back-end de update aceita apenas status/startAt/endAt
// (UpdateScheduleInputBodyDto). Na criação todos os vínculos são obrigatórios.
// O modo é informado via `context.isEdit` no resolver.
export const scheduleSchema = yup.object().shape({
  hostProfessionalId: yup.string().when('$isEdit', {
    is: true,
    then: (schema) => schema.notRequired(),
    otherwise: (schema) => schema.trim().required('Profissional é obrigatório'),
  }),
  patientId: yup.string().when('$isEdit', {
    is: true,
    then: (schema) => schema.notRequired(),
    otherwise: (schema) => schema.trim().required('Paciente é obrigatório'),
  }),
  // Carrega itemId + itemCatalogId no formato "itemId::itemCatalogId".
  procedure: yup.string().when('$isEdit', {
    is: true,
    then: (schema) => schema.notRequired(),
    otherwise: (schema) => schema.trim().required('Procedimento é obrigatório'),
  }),
  startAt: yup
    .string()
    .trim()
    .required('Data/hora de início é obrigatória'),
  endAt: yup
    .string()
    .trim()
    .required('Data/hora de término é obrigatória')
    .test(
      'is-after-start',
      'O término deve ser posterior ao início',
      (value, ctx) => {
        const start = ctx.parent.startAt;
        if (!value || !start) return true;
        return new Date(value).getTime() > new Date(start).getTime();
      },
    ),
  status: yup.string().required('Status é obrigatório'),
});
