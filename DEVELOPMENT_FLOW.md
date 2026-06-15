# Fluxo de Desenvolvimento - ClinicPro App

Este documento descreve o fluxo de trabalho padrão para implementação de novas features no ClinicPro App.

## Comandos de Desenvolvimento

### 1. Análise do SDK e Contratos
```bash
analyze sdk [módulo]
```
Exemplo: `analyze sdk health-items`

Este comando:
- Analisa interfaces/tipos do SDK
- Verifica endpoints disponíveis
- Identifica DTOs de entrada/saída
- Confirma exportação em api.ts

### 2. Verificação/Configuração de Serviço
```bash
check service [nome-do-service]
```
Exemplo: `check service ItemProductService`

Este comando:
- Verifica uso correto das instâncias do api.ts
- Confirma integração com interceptor JWT
- Valida tipagem dos métodos
- Sugere correções necessárias

### 3. Criar/Atualizar Serviço
```bash
create service [nome-do-service] [módulo-sdk]
```
Exemplo: `create service ItemProductService health-items`

Este comando:
- Cria serviço usando instâncias do api.ts
- Implementa métodos CRUD
- Adiciona tipagem forte
- Documenta o serviço

### 4. Criar/Atualizar Hooks
```bash
create hook [nome-do-hook] [service]
```
Exemplo: `create hook useProduct ItemProductService`

Este comando:
- Cria hook customizado se necessário
- Integra com useService genérico
- Adiciona lógica específica do domínio

### 5. Criar/Atualizar Formulário
```bash
create form [nome-do-form] [service]
```
Exemplo: `create form product-form ItemProductService`

Este comando:
- Cria formulário usando react-hook-form
- Integra com serviço
- Implementa validações
- Adiciona feedback de loading/erro

### 6. Criar/Atualizar Listagem
```bash
create list [nome-da-list] [service]
```
Exemplo: `create list product-list ItemProductService`

Este comando:
- Cria componente de listagem
- Integra com serviço
- Implementa paginação/filtros
- Adiciona ações (editar/excluir)

### 7. Criar/Atualizar Página
```bash
create page [nome-da-pagina] [components]
```
Exemplo: `create page products product-form,product-list`

Este comando:
- Cria página Next.js
- Integra componentes
- Implementa layout
- Adiciona rotas

### 8. Testar Integração
```bash
test integration [módulo]
```
Exemplo: `test integration products`

Este comando:
- Testa fluxo completo
- Verifica autenticação
- Valida tratamento de erros
- Confirma feedback ao usuário

## Exemplo de Fluxo Completo

Para implementar um novo módulo de produtos:

```bash
1. analyze sdk health-items
2. check service ItemProductService
3. create service ItemProductService health-items
4. create form product-form ItemProductService
5. create list product-list ItemProductService
6. create page products product-form,product-list
7. test integration products
```

## Boas Práticas

1. **SDK e API**:
   - Sempre use as instâncias exportadas de `api.ts`
   - Nunca crie novas instâncias de API diretamente
   - Mantenha o interceptor JWT configurado

2. **Tipagem**:
   - Use tipos do SDK quando disponíveis
   - Crie interfaces estendidas quando necessário
   - Mantenha tipagem forte em todos os componentes

3. **Componentes**:
   - Separe em componentes menores e reutilizáveis
   - Use hooks customizados para lógica complexa
   - Mantenha consistência no tratamento de erros

4. **Testes**:
   - Teste integrações com API
   - Valide formulários e validações
   - Verifique feedback ao usuário

## Estrutura de Arquivos

```
src/
  ├── sdk/              # SDK gerado e configurações
  ├── services/         # Serviços de API
  ├── hooks/            # Hooks customizados
  ├── components/       # Componentes React
  │   ├── pages/       # Componentes específicos de página
  │   └── shared/      # Componentes compartilhados
  └── pages/           # Páginas Next.js
```

## Observações

- Sempre verifique a documentação do SDK antes de implementar
- Mantenha consistência com os padrões existentes
- Documente alterações significativas
- Siga as práticas de segurança estabelecidas

## Sprint: Refatoração do Formulário de Produtos (17/12/2023)

### Objetivos
- Melhorar a validação e formatação dos campos do formulário
- Implementar tratamento adequado de datas e valores monetários
- Corrigir problemas de tipagem e loops infinitos
- Padronizar a estrutura do formulário

### Principais Mudanças

#### 1. Validação do Formulário
- Implementado schema Yup com regras específicas para cada campo
- Adicionada validação de formato para datas (dd/mm/yyyy)
- Campos obrigatórios agora têm mensagens de erro personalizadas

#### 2. Tratamento de Datas
- Utilização da função `formatDate` da utils para padronização
- Fluxo de conversão: API -> formatDate('dd/mm/yyyy') -> form -> formatDate('yyyy-mm-dd') -> API
- Adicionado fallback para datas vazias ou inválidas

#### 3. Valores Monetários
- Implementação do componente `CurrencyInput`
- Formatação automática para moeda brasileira (BRL)
- Conversão adequada entre string formatada e número para a API

#### 4. Correções de Performance
- Resolvido problema de loop infinito no useEffect
- Adicionada verificação de `isDirty` para evitar resets desnecessários
- Memoização da função onSubmit com useCallback

#### 5. Melhorias de Tipagem
- Interface FormData atualizada para corresponder ao schema Yup
- Uso de Partial<FormData> para defaultValues
- Tipagem correta para dados da API

### Arquivos Modificados
1. `item-product-form.tsx`
   - Atualização do formulário principal
   - Implementação do fluxo de dados
   - Correção de loops e tipagem

2. `item-product-schema.ts`
   - Definição do schema de validação
   - Regras para todos os campos obrigatórios
   - Validação específica para datas

3. `CurrencyInput.tsx`
   - Componente para campos monetários
   - Integração com React Hook Form
   - Formatação automática de valores

### Pontos de Atenção
- O formulário agora espera datas no formato dd/mm/yyyy
- Valores monetários são sempre formatados em BRL
- Todos os campos são obrigatórios, exceto quando especificado
- O reset do formulário só acontece quando necessário

### Próximos Passos
1. Implementar testes unitários para o formulário
2. Adicionar validações adicionais conforme necessidade
3. Melhorar feedback visual para erros de validação
4. Considerar internacionalização para mensagens de erro
