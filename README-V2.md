# Nova Arquitetura Modular - V2

Este documento descreve a nova arquitetura modular do projeto, com foco em organização, manutenibilidade e escalabilidade.

## Estrutura de Módulos

```bash
src/
├── modules/
    └── ${MODULE_NAME}/
        ├── components/
        │   ├── form/
        │   │   ├── input/
        │   │   │   └── ${MODULE_NAME}.input.tsx
        │   │   └── ${MODULE_NAME}.form.tsx
        │   ├── list/
        │   │   └── ${MODULE_NAME}.list.tsx
        │   ├── modal/
        │   │   └── ${MODULE_NAME}.modal.tsx
        │   ├── card/
        │   │   └── ${MODULE_NAME}.card.tsx
        │   ├── filter/
        │   │   └── ${MODULE_NAME}.filter.tsx
        │   ├── table/
        │   │   └── ${MODULE_NAME}.table.tsx
        │   └── widget/
        │       └── ${MODULE_NAME}.widget.tsx
        ├── validation/
        │   └── ${MODULE_NAME}.schema.ts
        ├── constants/
        │   └── ${MODULE_NAME}.constants.ts
        ├── services/
        │   └── ${MODULE_NAME}.service.ts
        ├── store/
        │   └── ${MODULE_NAME}.store.ts
        ├── hooks/
        │   └── use${MODULE_NAME}.hook.ts
        ├── interfaces/
        │   └── ${MODULE_NAME}.interface.ts
        ├── pages/
        │   ├── ${MODULE_NAME}.list.page.tsx
        │   ├── ${MODULE_NAME}.create.page.tsx
        │   ├── ${MODULE_NAME}.edit.page.tsx
        │   └── ${MODULE_NAME}.view.page.tsx
        └── utils/
            └── ${MODULE_NAME}.utils.ts
```

## Responsabilidades

- **components**: Componentes React do módulo
  - **form**: Formulários e inputs
  - **list**: Listagem de itens
  - **modal**: Modais do módulo
  - **card**: Cards e visualizações
  - **filter**: Filtros de busca
  - **table**: Tabelas de dados
  - **widget**: Widgets para dashboard
- **validation**: Schemas de validação
- **constants**: Constantes e configurações
- **services**: Serviços e APIs
- **store**: Gerenciamento de estado
- **hooks**: Hooks personalizados
- **interfaces**: Types e interfaces TypeScript
- **pages**: Páginas do módulo (componentes de página para Next.js)
- **utils**: Funções utilitárias do módulo

## Comandos para Criar Novo Módulo

### 1. Criar Diretórios

```bash
# Criar estrutura base de diretórios
mkdir -p src/modules/${MODULE_NAME}/components/form/input && \
mkdir -p src/modules/${MODULE_NAME}/components/list && \
mkdir -p src/modules/${MODULE_NAME}/components/modal && \
mkdir -p src/modules/${MODULE_NAME}/components/card && \
mkdir -p src/modules/${MODULE_NAME}/components/filter && \
mkdir -p src/modules/${MODULE_NAME}/components/table && \
mkdir -p src/modules/${MODULE_NAME}/components/widget && \
mkdir -p src/modules/${MODULE_NAME}/validation && \
mkdir -p src/modules/${MODULE_NAME}/constants && \
mkdir -p src/modules/${MODULE_NAME}/services && \
mkdir -p src/modules/${MODULE_NAME}/store && \
mkdir -p src/modules/${MODULE_NAME}/hooks && \
mkdir -p src/modules/${MODULE_NAME}/interfaces && \
mkdir -p src/modules/${MODULE_NAME}/pages && \
mkdir -p src/modules/${MODULE_NAME}/utils
```

### 2. Criar Arquivos Base

```bash
# Form e Input
touch src/modules/${MODULE_NAME}/components/form/input/${MODULE_NAME}.input.tsx
touch src/modules/${MODULE_NAME}/components/form/${MODULE_NAME}.form.tsx

# Outros Componentes
touch src/modules/${MODULE_NAME}/components/list/${MODULE_NAME}.list.tsx
touch src/modules/${MODULE_NAME}/components/modal/${MODULE_NAME}.modal.tsx
touch src/modules/${MODULE_NAME}/components/card/${MODULE_NAME}.card.tsx
touch src/modules/${MODULE_NAME}/components/filter/${MODULE_NAME}.filter.tsx
touch src/modules/${MODULE_NAME}/components/table/${MODULE_NAME}.table.tsx
touch src/modules/${MODULE_NAME}/components/widget/${MODULE_NAME}.widget.tsx

# Arquivos de Suporte
touch src/modules/${MODULE_NAME}/validation/${MODULE_NAME}.schema.ts
touch src/modules/${MODULE_NAME}/constants/${MODULE_NAME}.constants.ts
touch src/modules/${MODULE_NAME}/services/${MODULE_NAME}.service.ts
touch src/modules/${MODULE_NAME}/store/${MODULE_NAME}.store.ts
touch src/modules/${MODULE_NAME}/hooks/use${MODULE_NAME}.hook.ts
touch src/modules/${MODULE_NAME}/interfaces/${MODULE_NAME}.interface.ts
touch src/modules/${MODULE_NAME}/pages/${MODULE_NAME}.{list,create,edit,view}.page.tsx
touch src/modules/${MODULE_NAME}/utils/${MODULE_NAME}.utils.ts
```

### 3. Comando Completo

```bash
# Criar diretórios
mkdir -p src/modules/${MODULE_NAME}/components/form/input && \
mkdir -p src/modules/${MODULE_NAME}/components/list && \
mkdir -p src/modules/${MODULE_NAME}/components/modal && \
mkdir -p src/modules/${MODULE_NAME}/components/card && \
mkdir -p src/modules/${MODULE_NAME}/components/filter && \
mkdir -p src/modules/${MODULE_NAME}/components/table && \
mkdir -p src/modules/${MODULE_NAME}/components/widget && \
mkdir -p src/modules/${MODULE_NAME}/validation && \
mkdir -p src/modules/${MODULE_NAME}/constants && \
mkdir -p src/modules/${MODULE_NAME}/services && \
mkdir -p src/modules/${MODULE_NAME}/store && \
mkdir -p src/modules/${MODULE_NAME}/hooks && \
mkdir -p src/modules/${MODULE_NAME}/interfaces && \
mkdir -p src/modules/${MODULE_NAME}/pages && \
mkdir -p src/modules/${MODULE_NAME}/utils

# Criar arquivos
touch src/modules/${MODULE_NAME}/components/form/input/${MODULE_NAME}.input.tsx && \
touch src/modules/${MODULE_NAME}/components/form/${MODULE_NAME}.form.tsx && \
touch src/modules/${MODULE_NAME}/components/list/${MODULE_NAME}.list.tsx && \
touch src/modules/${MODULE_NAME}/components/modal/${MODULE_NAME}.modal.tsx && \
touch src/modules/${MODULE_NAME}/components/card/${MODULE_NAME}.card.tsx && \
touch src/modules/${MODULE_NAME}/components/filter/${MODULE_NAME}.filter.tsx && \
touch src/modules/${MODULE_NAME}/components/table/${MODULE_NAME}.table.tsx && \
touch src/modules/${MODULE_NAME}/components/widget/${MODULE_NAME}.widget.tsx && \
touch src/modules/${MODULE_NAME}/validation/${MODULE_NAME}.schema.ts && \
touch src/modules/${MODULE_NAME}/constants/${MODULE_NAME}.constants.ts && \
touch src/modules/${MODULE_NAME}/services/${MODULE_NAME}.service.ts && \
touch src/modules/${MODULE_NAME}/store/${MODULE_NAME}.store.ts && \
touch src/modules/${MODULE_NAME}/hooks/use${MODULE_NAME}.hook.ts && \
touch src/modules/${MODULE_NAME}/interfaces/${MODULE_NAME}.interface.ts && \
touch src/modules/${MODULE_NAME}/pages/${MODULE_NAME}.{list,create,edit,view}.page.tsx && \
touch src/modules/${MODULE_NAME}/utils/${MODULE_NAME}.utils.ts
```

## Dependências Necessárias

```bash
# Gerenciamento de Estado e Formulários
npm install zustand react-hook-form @hookform/resolvers yup

# Gerenciamento de Queries
npm install @tanstack/react-query

# UI e Componentes
npm install @tanstack/react-table
```

## Observações Importantes

1. Sempre comece pela implementação das interfaces do SDK
2. Mantenha consistência com tipos do SDK em todos os componentes
3. Implemente validações baseadas nos DTOs do SDK
4. Teste cada camada antes de prosseguir
5. Mantenha o padrão de nomenclatura
6. Todos os tipos devem vir do SDK quando possível
7. Use os métodos da API exatamente como definidos no SDK

## Guia de Implementação para Agentes AI

### 1. Análise Inicial

```typescript
// 1. Verificar SDK e tipos necessários
const requiredSDKTypes = [
  `${MODULE_NAME}Api`,
  `Create${MODULE_NAME}InputBodyDto`,
  `Update${MODULE_NAME}InputBodyDto`,
  `FindAll${MODULE_NAME}OutputDto`,
  `FindOne${MODULE_NAME}OutputDto`,
];

// 2. Verificar diretório base
const baseDir = `src/modules/${MODULE_NAME.toLowerCase()}`;

// 3. Regras de nomenclatura
const naming = {
  pascal: MODULE_NAME, // ItemHealthInsurance
  camel: MODULE_NAME.charAt(0).toLowerCase() + MODULE_NAME.slice(1), // itemHealthInsurance
  kebab: MODULE_NAME.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(), // item-health-insurance
  snake: MODULE_NAME.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase(), // item_health_insurance
};
```

### 2. Sequência de Implementação

1. **Interfaces e Types**:

   - Verificar tipos do SDK
   - Implementar interfaces adicionais necessárias
   - Validar tipagem com TypeScript

2. **Validação e Schemas**:

   - Criar schemas Yup baseados nos DTOs
   - Implementar validações customizadas
   - Testar todas as validações

3. **Serviços e API**:

   - Implementar métodos do SDK
   - Adicionar tratamento de erros
   - Configurar interceptors se necessário

4. **Store e Estado**:

   - Criar store com Zustand
   - Implementar actions e selectors
   - Testar gerenciamento de estado

5. **Hooks e Queries**:

   - Implementar hooks customizados
   - Configurar React Query
   - Testar cache e invalidação

6. **Componentes**:

   - Criar componentes base
   - Implementar formulários
   - Adicionar validação e feedback

7. **Páginas**:
   - Criar páginas do Next.js
   - Implementar rotas e navegação
   - Testar fluxo completo

### 3. Validações

```typescript
const validations = {
  // Pré-implementação
  pre: [
    'Verificar SDK disponível',
    'Confirmar tipos necessários',
    'Validar estrutura de diretórios',
    'Checar conflitos de nomes',
  ],

  // Durante implementação
  during: [
    'Validar imports',
    'Confirmar tipos corretos',
    'Verificar sintaxe',
    'Checar dependências circulares',
  ],

  // Pós-implementação
  post: [
    'Confirmar arquivos criados',
    'Validar exports',
    'Verificar integração',
    'Testar tipagem',
  ],
};
```

## Módulo Item Catalog Product

Este módulo deve ser implementado utilizando as interfaces e métodos definidos no SDK. Todas as implementações devem seguir estritamente os tipos e métodos fornecidos pelo SDK para garantir consistência com a API.

### SDK Base

```bash
# Defina o nome do módulo para tornar os imports dinâmicos
const MODULE_NAME = 'ItemCatalogProduct'; // ou 'ItemHealthInsurance'
const MODULE_PREFIX = 'API'; // prefixo da API no SDK
const API_CLASS_NAME = `${MODULE_PREFIX}${MODULE_NAME}Api`;

# Opção 1: Importe a API do SDK principal:
import { `${MODULE_NAME}Api` } from '@/sdk/api';

# Opção 2: Importe diretamente do módulo health-items:
import {
  `${API_CLASS_NAME}`,
  `Create${MODULE_NAME}InputBodyDto`,
  `Update${MODULE_NAME}InputBodyDto`,
  `FindAll${MODULE_NAME}OutputDto`,
  `FindOne${MODULE_NAME}OutputDto`
} from '@/sdk/health-items/api';

# Exemplo de uso nas interfaces:
export type {
  `Create${MODULE_NAME}InputBodyDto` as CreateInput,
  `Update${MODULE_NAME}InputBodyDto` as UpdateInput,
  `FindAll${MODULE_NAME}OutputDto` as ListOutput,
  `FindOne${MODULE_NAME}OutputDto` as DetailOutput,
};
```

### 1. Interfaces

```bash
# Implemente o arquivo interfaces/$MODULE_NAME.interface.ts
# Use as constantes para importar as interfaces:
import type {
  `Create${MODULE_NAME}InputBodyDto`,
  `Update${MODULE_NAME}InputBodyDto`,
  `FindAll${MODULE_NAME}OutputDto`,
  `FindOne${MODULE_NAME}OutputDto`
} from '@/sdk/health-items/api';


# Adicione interfaces adicionais necessárias para o módulo
```

### 2. Constants

```bash
# Implemente o arquivo constants/$MODULE_NAME.constants.ts
export const `${MODULE_NAME}_CONSTANTS` = {
  DEFAULT_PAGE_SIZE: 10,
  DEFAULT_PAGE: 1,
  TABLE_COLUMNS: [
    { key: 'name', label: 'Nome' },
    { key: 'title', label: 'Título' },
    // ... outras colunas baseadas nos campos do DTO
  ]
} as const;

export const `${MODULE_NAME}_MESSAGES` = {
  CREATE_SUCCESS: `${MODULE_NAME} cadastrado com sucesso`,
  UPDATE_SUCCESS: `${MODULE_NAME} atualizado com sucesso`,
  DELETE_SUCCESS: `${MODULE_NAME} removido com sucesso`,
  VALIDATION_ERROR: 'Erro de validação',
  SERVER_ERROR: 'Erro ao processar requisição'
} as const;
```

### 3. Services

```bash
# Implemente o arquivo services/$MODULE_NAME.service.ts
# Use as constantes para importar a API:
import { `${API_CLASS_NAME}` } from '@/sdk/health-items/api';

export class `${MODULE_NAME}Service` {
  private api = new `${API_CLASS_NAME}`();

  async getAll(filters: Filters) {
    return await this.api[`findAll${MODULE_NAME}`](filters);
  }

  async getById(id: string) {
    return await this.api[`findOne${MODULE_NAME}`](id);
  }

  // ... outros métodos
}
```

### 4. Store

```bash
# Implemente o arquivo store/$MODULE_NAME.store.ts
import { create } from 'zustand';
import type {
  `FindAll${MODULE_NAME}OutputDto`,
  `FindOne${MODULE_NAME}OutputDto`
} from '@/sdk/health-items/api';

interface `${MODULE_NAME}Store` {
  items: `FindAll${MODULE_NAME}OutputDto`;
  selectedItem: `FindOne${MODULE_NAME}OutputDto` | null;
  filters: Filters;
  setItems: (items: `FindAll${MODULE_NAME}OutputDto`) => void;
  setSelectedItem: (item: `FindOne${MODULE_NAME}OutputDto` | null) => void;
  setFilters: (filters: Partial<Filters>) => void;
}

export const use`${MODULE_NAME}Store` = create<`${MODULE_NAME}Store`>((set) => ({
  items: [],
  selectedItem: null,
  filters: {
    page: 1,
    limit: 10
  },
  setItems: (items) => set({ items }),
  setSelectedItem: (selectedItem) => set({ selectedItem }),
  setFilters: (filters) => set((state) => ({
    filters: { ...state.filters, ...filters }
  }))
}));
```

### 5. Validation

```bash
# Implemente o arquivo validation/$MODULE_NAME.schema.ts
import * as yup from 'yup';
import type { `Create${MODULE_NAME}InputBodyDto` } from '@/sdk/api';

export const `${MODULE_NAME}Schema`: yup.Schema<`Create${MODULE_NAME}InputBodyDto`> = yup.object({
  name: yup.string().required('Nome é obrigatório'),
  title: yup.string().required('Título é obrigatório'),
  // ... outras validações baseadas nos campos do DTO
});
```

### 6. Hooks

```bash
# Implemente o arquivo hooks/use$MODULE_NAME.hook.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { `${MODULE_NAME}Service` } from '../services';
import { use`${MODULE_NAME}Store` } from '../store';
import type { `Create${MODULE_NAME}InputBodyDto` } from '@/sdk/health-items/api';

export function use`${MODULE_NAME}`() {
  const queryClient = useQueryClient();
  const service = new `${MODULE_NAME}Service`();
  const { filters, setItems } = use`${MODULE_NAME}Store`();

  const { data, isLoading } = useQuery(
    [`${MODULE_NAME.toLowerCase()}s`, filters],
    () => service.getAll(filters),
    {
      onSuccess: (data) => {
        setItems(data.data);
      }
    }
  );

  const createMutation = useMutation(
    (data: `Create${MODULE_NAME}InputBodyDto`) => service.create(data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries([`${MODULE_NAME.toLowerCase()}s`]);
      }
    }
  );

  // ... outras mutations

  return {
    data,
    isLoading,
    create: createMutation.mutate,
    // ... outros métodos
  };
}
```

### 7. Components

#### Form

```bash
# Implemente o arquivo components/form/$MODULE_NAME.form.tsx
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { use`${MODULE_NAME}` } from '../../hooks';
import { `${MODULE_NAME}Schema` } from '../../validation';
import type { `Create${MODULE_NAME}InputBodyDto` } from '@/sdk/health-items/api';

export function `${MODULE_NAME}Form`() {
  const { create } = use`${MODULE_NAME}`();
  const { register, handleSubmit } = useForm<`Create${MODULE_NAME}InputBodyDto`>({
    resolver: yupResolver(`${MODULE_NAME}Schema`)
  });

  const onSubmit = (data: `Create${MODULE_NAME}InputBodyDto`) => {
    create(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Campos do formulário */}
    </form>
  );
}
```

#### Table

```bash
# Implemente o arquivo components/table/$MODULE_NAME.table.tsx
import { use`${MODULE_NAME}` } from '../../hooks';
import { `${MODULE_NAME}_CONSTANTS` } from '../../constants';
import type { `FindAll${MODULE_NAME}OutputDto` } from '@/sdk/health-items/api';

export function `${MODULE_NAME}Table`() {
  const { data, isLoading } = use`${MODULE_NAME}`();
  const { TABLE_COLUMNS } = `${MODULE_NAME}_CONSTANTS`;

  return (
    <table>
      <thead>
        <tr>
          {TABLE_COLUMNS.map(column => (
            <th key={column.key}>{column.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data?.data.map(item => (
          <tr key={item.id}>
            {TABLE_COLUMNS.map(column => (
              <td key={`${item.id}-${column.key}`}>{item[column.key]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

#### List

```bash
# Implemente o arquivo components/list/$MODULE_NAME.list.tsx
import { use`${MODULE_NAME}` } from '../../hooks';
import type { `FindAll${MODULE_NAME}OutputDto` } from '@/sdk/health-items/api';

export function `${MODULE_NAME}List`() {
  const { data, isLoading } = use`${MODULE_NAME}`();

  return (
    <div>
      {data?.data.map(item => (
        <div key={item.id}>
          {/* Renderize os campos do item */}
        </div>
      ))}
    </div>
  );
}
```

#### Modal

```bash
# Implemente o arquivo components/modal/$MODULE_NAME.modal.tsx
import { `${MODULE_NAME}Form` } from '../form';
import type { `FindOne${MODULE_NAME}OutputDto` } from '@/sdk/health-items/api';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  item?: `FindOne${MODULE_NAME}OutputDto`;
}

export function `${MODULE_NAME}Modal`({ isOpen, onClose, item }: Props) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <`${MODULE_NAME}Form` item={item} />
    </Modal>
  );
}
```

#### Filter

```bash
# Implemente o arquivo components/filter/$MODULE_NAME.filter.tsx
import { use`${MODULE_NAME}Store` } from '../../store';

export function `${MODULE_NAME}Filter`() {
  const { filters, setFilters } = use`${MODULE_NAME}Store`();

  return (
    <form>
      {/* Campos de filtro baseados na API */}
    </form>
  );
}
```

#### Card

```bash
# Implemente o arquivo components/card/$MODULE_NAME.card.tsx
import type { `FindOne${MODULE_NAME}OutputDto` } from '@/sdk/health-items/api';

interface Props {
  item: `FindOne${MODULE_NAME}OutputDto`;
}

export function `${MODULE_NAME}Card`({ item }: Props) {
  return (
    <div>
      {/* Renderize os campos do item */}
    </div>
  );
}
```

#### Widget

```bash
# Implemente o arquivo components/widget/$MODULE_NAME.widget.tsx
import { use`${MODULE_NAME}` } from '../../hooks';
import type { `FindAll${MODULE_NAME}OutputDto` } from '@/sdk/health-items/api';

export function `${MODULE_NAME}Widget`() {
  const { data } = use`${MODULE_NAME}`();

  return (
    <div>
      {/* Renderize um resumo dos dados */}
    </div>
  );
}
```

### 8. Inputs

#### Base Input

```bash
# Implemente o arquivo components/form/input/$MODULE_NAME.input.tsx
import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Input from '@/components/elements/form/input/Input';
import CurrencyInput from '@/components/elements/form/input/CurrencyInput';
import Textarea from '@/components/elements/form/textarea/Textarea';
import type { `Create${MODULE_NAME}InputBodyDto` } from '@/sdk/api';

export function `${MODULE_NAME}Input`() {
  const {
    register,
    control,
    formState: { errors }
  } = useFormContext<`Create${MODULE_NAME}InputBodyDto`>();

  return (
    <div className="space-y-6">
      {/* Campos baseados no DTO do SDK */}
      <div className="grid grid-cols-12 gap-4">
        {/* Campos de texto simples */}
        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Nome"
            placeholder="Nome do item"
            error={errors.name?.message}
            icon="lucide:package"
            {...register('name')}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Título"
            placeholder="Título do item"
            error={errors.title?.message}
            icon="lucide:text"
            {...register('title')}
          />
        </div>
      </div>

      {/* Campos de área de texto */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12">
          <Textarea
            label="Descrição"
            placeholder="Descrição do item"
            error={errors.description?.message}
            {...register('description')}
          />
        </div>
      </div>

      {/* Campos monetários */}
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <CurrencyInput
                label="Valor"
                placeholder="Valor do item"
                error={errors.price}
                icon="lucide:dollar-sign"
                {...field}
              />
            )}
          />
        </div>
      </div>

      {/* Outros campos específicos do módulo */}
      <div className="grid grid-cols-12 gap-4">
        {/* Adicione campos específicos do seu DTO aqui */}
      </div>
    </div>
  );
}
```

O componente de input deve:

1. Usar `useFormContext` com o tipo do DTO
2. Agrupar campos relacionados em grids
3. Usar componentes base do design system
4. Tratar erros de validação
5. Implementar campos específicos do DTO

Exemplo de uso no formulário:

```typescript
// components/form/${MODULE_NAME}.form.tsx
import { FormProvider, useForm } from 'react-hook-form';
import { ${MODULE_NAME}Input } from './input';
import { ${MODULE_NAME}Schema } from '../../validation';
import type { `Create${MODULE_NAME}InputBodyDto` } from '@/sdk/api';

export function `${MODULE_NAME}Form`() {
  const methods = useForm<`Create${MODULE_NAME}InputBodyDto`>({
    resolver: yupResolver(${MODULE_NAME}Schema)
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <${MODULE_NAME}Input />
        {/* Outros elementos do formulário */}
      </form>
    </FormProvider>
  );
}

```

```

```
