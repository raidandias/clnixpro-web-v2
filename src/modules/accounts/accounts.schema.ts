import * as yup from 'yup';

export const ACCOUNT_STATUS_OPTIONS = [
  { label: 'Ativa', value: 'ENABLED' },
  { label: 'Inativa', value: 'DISABLED' },
  { label: 'Aguardando aprovação', value: 'WAITING_APPROVAL' },
];

export const ACCOUNT_DOCUMENT_TYPE_OPTIONS = [
  { label: 'CNPJ', value: 'CNPJ' },
  { label: 'CPF', value: 'CPF' },
];

export const accountSchema = yup.object().shape({
  name: yup.string().trim().required('Nome é obrigatório'),
  corporateName: yup.string().trim().required('Razão social é obrigatória'),
  fantasyName: yup.string().trim().required('Nome fantasia é obrigatório'),
  segment: yup.string().trim().required('Segmento é obrigatório'),
  document: yup.string().trim().required('Documento é obrigatório'),
  documentType: yup.string().trim().required('Tipo de documento é obrigatório'),
  domain: yup.string().trim().required('Domínio é obrigatório'),
  email: yup
    .string()
    .trim()
    .required('E-mail é obrigatório')
    .email('E-mail inválido'),
  status: yup.string().trim().required('Status é obrigatório'),
  // Endereço
  zipCode: yup.string().trim().default(''),
  street: yup.string().trim().default(''),
  neighborhood: yup.string().trim().default(''),
  city: yup.string().trim().default(''),
  state: yup.string().trim().default(''),
  country: yup.string().trim().default(''),
  complement: yup.string().trim().default(''),
  // Telefone
  countryCodePhone: yup.string().trim().default(''),
  areaCodePhone: yup.string().trim().default(''),
  phoneNumber: yup.string().trim().default(''),
});

export type AccountFormValues = yup.InferType<typeof accountSchema>;
