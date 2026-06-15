import * as yup from 'yup';

export const itemHealthInsuranceSchema = yup.object().shape({
  healthInsuranceId: yup.string().required('Convênio é obrigatório'),
  paymentValue: yup
    .string()
    .required('Valor é obrigatório')
    .test('min', 'Valor deve ser maior que zero', (value) => {
      if (!value) return false;
      const numericValue = parseFloat(
        value.replace(/[^\d,]/g, '').replace(',', '.'),
      );
      return numericValue > 0;
    }),
});
