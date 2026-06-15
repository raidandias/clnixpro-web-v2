import * as yup from 'yup';

export const itemCatalogServiceSchema = yup.object().shape({
  name: yup.string().trim().required('Nome do Serviço é obrigatório'),
  title: yup.string().trim().required('Título é obrigatório'),
  description: yup.string().trim().required('Descrição é obrigatória'),
  price: yup.string().trim().required('Valor é obrigatório'),
  costPrice: yup.string().trim().required('Valor de custo é obrigatório'),
  flagBenefit: yup.boolean().required('Benefício é obrigatório'),
  duration: yup.number().required('Duração é obrigatória'),
  bodyMembers: yup.string().required('Membros do corpo é obrigatório'),
  observationForProfessional: yup.string().trim(),
  observationForPatient: yup.string().trim(),
});
