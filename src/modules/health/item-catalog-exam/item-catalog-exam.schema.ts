import * as yup from 'yup';

export const itemCatalogExamSchema = yup.object().shape({
  name: yup.string().trim().required('Nome do Exame é obrigatório'),
  title: yup.string().trim().required('Título é obrigatório'),
  description: yup.string().trim().required('Descrição é obrigatória'),
  price: yup.string().trim().required('Valor é obrigatório'),
  costPrice: yup.string().trim().required('Valor de custo é obrigatório'),
  flagBenefit: yup.boolean().required('Benefício é obrigatório'),
  duration: yup.number().required('Duração é obrigatória'),
  bodyMembers: yup.string().required('Membros do corpo é obrigatório'),
  typeExam: yup.string().trim().required('Tipo de exame é obrigatório'),
  protocol: yup.string().trim().required('Protocolo é obrigatório'),
  indications: yup.string().trim(),
  observationForProfessional: yup.string().trim(),
  observationForPatient: yup.string().trim(),
});
