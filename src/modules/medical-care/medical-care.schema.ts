import * as yup from 'yup';

export const MEDICAL_CARE_STATUS_OPTIONS = [
  { label: 'Aguardando', value: 'WAITING' },
  { label: 'Confirmado', value: 'CONFIRMED' },
  { label: 'Cancelado', value: 'CANCELED' },
  { label: 'Em andamento', value: 'IN_PROGRESS' },
];

export const medicalCareSchema = yup.object().shape({
  professionalId: yup
    .string()
    .trim()
    .required('Profissional é obrigatório')
    .uuid('ID de profissional inválido'),
  patientId: yup
    .string()
    .trim()
    .required('Paciente é obrigatório')
    .uuid('ID de paciente inválido'),
  scheduleId: yup
    .string()
    .trim()
    .required('Agendamento é obrigatório')
    .uuid('ID de agendamento inválido'),
  description: yup
    .string()
    .trim()
    .required('Descrição é obrigatória')
    .min(3, 'A descrição deve ter ao menos 3 caracteres'),
  observation: yup.string().trim().optional(),
  prescription: yup.string().trim().optional(),
  status: yup
    .string()
    .oneOf(
      ['WAITING', 'CONFIRMED', 'CANCELED', 'IN_PROGRESS'],
      'Status inválido',
    )
    .required('Status é obrigatório'),
  startAt: yup.string().trim().required('Data de início é obrigatória'),
  endAt: yup
    .string()
    .trim()
    .required('Data de término é obrigatória')
    .test(
      'is-after-start',
      'O término deve ser posterior ao início',
      function (value) {
        const { startAt } = this.parent;
        if (!value || !startAt) return true;
        return new Date(value).getTime() >= new Date(startAt).getTime();
      },
    ),
});
