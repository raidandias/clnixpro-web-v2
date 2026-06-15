import * as yup from 'yup';
import type { CreateItemInputBodyDto } from '@/sdk/health-items/api';
import { CreateItemInputBodyDtoCategoryEnum } from '@/sdk/health-items/api';

export const ItemSchema: yup.Schema<CreateItemInputBodyDto> = yup.object({
  accountId: yup.string().optional().uuid('ID da conta inválido'),

  supplierId: yup.string().optional().uuid('ID do fornecedor inválido'),

  name: yup
    .string()
    .required('Nome é obrigatório')
    .min(3, 'Nome deve ter no mínimo 3 caracteres')
    .max(100, 'Nome deve ter no máximo 100 caracteres'),

  description: yup
    .string()
    .required('Descrição é obrigatória')
    .max(500, 'Descrição deve ter no máximo 500 caracteres'),

  category: yup
    .string()
    .required('Categoria é obrigatória')
    .oneOf(
      Object.values(CreateItemInputBodyDtoCategoryEnum),
      'Categoria inválida',
    ),
});

export type ItemFormData = yup.InferType<typeof ItemSchema>;
