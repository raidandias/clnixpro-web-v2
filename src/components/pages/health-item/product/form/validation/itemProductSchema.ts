import * as yup from 'yup';
import { parse, isValid } from 'date-fns';

export const itemProductSchema = yup.object().shape({
  name: yup.string().trim().required('Nome do Produto é obrigatório'),
  description: yup.string().trim().required('Descrição é obrigatória'),
  title: yup.string().trim().required('Título é obrigatório'),
  price: yup.string().trim().required('Valor de renovação é obrigatório'),
  costPrice: yup.string().trim().required('Valor de renovação é obrigatório'),
  manufacturer: yup.string().trim().required('Fabricante é obrigatório'),
  expiryAt: yup
    .string()
    .trim()
    .required('Data de aniversário é obrigatória')
    .matches(
      /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d\d$/,
      'Data deve estar no formato dd/mm/yyyy',
    )
    .test('is-valid-date', 'Data de aniversário inválida', (value) => {
      if (!value) return false;
      const parsedDate = parse(value, 'dd/MM/yyyy', new Date());
      return isValid(parsedDate);
    }),
});
