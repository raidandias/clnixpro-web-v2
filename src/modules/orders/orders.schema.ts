import * as yup from 'yup';

export const ORDER_STATUS_OPTIONS = [
  { label: 'Aguardando', value: 'WAITING' },
  { label: 'Confirmado', value: 'CONFIRMED' },
  { label: 'Cancelado', value: 'CANCELED' },
];

export const orderSchema = yup.object().shape({
  patientId: yup
    .string()
    .trim()
    .required('Paciente é obrigatório')
    .uuid('ID de paciente inválido'),
  healthInsuranceId: yup
    .string()
    .trim()
    .uuid('ID de convênio inválido')
    .nullable()
    .transform((value) => (value === '' ? null : value)),
  status: yup
    .string()
    .trim()
    .oneOf(['WAITING', 'CONFIRMED', 'CANCELED'], 'Status inválido')
    .required('Status é obrigatório'),
});
