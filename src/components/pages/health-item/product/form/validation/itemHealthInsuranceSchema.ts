import * as yup from 'yup';

const insuranceSchema = yup.object().shape({
  healthInsuranceId: yup.string().required('Convênio é obrigatório'),
  paymentValue: yup.string().required('Valor de pagamento é obrigatório'),
});

export const itemHealthInsuranceSchema = yup.object().shape({
  insurances: yup
    .array()
    .of(insuranceSchema)
    .min(1, 'Adicione pelo menos um convênio'),
});
