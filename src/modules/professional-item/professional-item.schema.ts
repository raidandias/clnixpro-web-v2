import { CreateProfessionalItemInputBodyDtoFormOfPaymentEnum } from '@/sdk/professionals';
import * as yup from 'yup';

export const professionalItemSchema = yup.object().shape({
  itemId: yup.string().required('Item é obrigatório'),
  itemCatalogId: yup.string().required('Item é obrigatório'),
  formOfPayment: yup
    .string()
    .required('Forma de pagamento é obrigatório')
    .oneOf(
      Object.values(CreateProfessionalItemInputBodyDtoFormOfPaymentEnum),
      'Forma de pagamento inválida',
    ),
  paymentValue: yup.string().when('formOfPayment', {
    is: CreateProfessionalItemInputBodyDtoFormOfPaymentEnum.Fixed,
    then: (schema) => schema.required('Valor é obrigatório'),
    otherwise: (schema) => schema.notRequired(),
  }),
  percentageValue: yup.string().when('formOfPayment', {
    is: CreateProfessionalItemInputBodyDtoFormOfPaymentEnum.Percentage,
    then: (schema) => schema.required('Porcentagem é obrigatória'),
    otherwise: (schema) => schema.notRequired(),
  }),
});
