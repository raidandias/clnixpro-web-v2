---
name: smart-crud-forms
description: Use ao criar ou editar QUALQUER formulário/CRUD neste projeto (ClinixPro). Regra principal — nunca expor um campo de formulário que receba um ID cru; chaves estrangeiras (xxxId) devem ser selecionadas via dropdown/autocomplete populado pelo hook/service da entidade referenciada, exibindo rótulo legível (nome/título) e guardando o id por baixo. CRUD deve ser inteligente em usabilidade.
---

# CRUD inteligente — sem campos de ID crus

## Regra de ouro
**NUNCA** coloque um `<Input>` de texto para o usuário digitar um ID (ex.: `itemId`, `patientId`, `professionalId`, `customerId`, `accountId`, `userId`, `itemCatalogId`, etc.). O usuário final não conhece IDs.

Para toda **chave estrangeira** (`*Id`), renderize um **`<Select>` / autocomplete** populado a partir do **hook/service da entidade referenciada**, mostrando um **rótulo legível** (name/title/nome do paciente, etc.). O `value` da option é o `id`; o formulário guarda o `id` internamente.

## Padrão (react-hook-form + Controller + hook da entidade)

```tsx
// Errado: usuário teria que digitar o id
<Input {...register('patientId')} label="Paciente" />

// Certo: select alimentado pelo hook da entidade referenciada
const { patients, loading, findAll } = usePatient();
useEffect(() => { findAll({ page: '1', perPage: '100' }); }, []);

<Controller
  name="patientId"
  control={control}
  render={({ field }) => (
    <Select
      label="Paciente"
      placeholder="Selecione o paciente"
      loading={loading}
      error={errors.patientId?.message as string}
      options={[
        { value: '', label: 'Selecione o paciente' },
        ...(patients?.data ?? []).map((p) => ({
          value: p.id,
          label: p.user?.name ?? p.name, // SEMPRE rótulo legível, nunca o id
        })),
      ]}
      {...field}
    />
  )}
/>
```

## Diretrizes de usabilidade
- **Rótulo legível sempre**: nome, título, razão social — nunca o id na tela.
- **Pré-seleção na edição**: ao abrir em modo edição, o select já vem com o valor atual.
- **Listas grandes**: prefira autocomplete com busca (findAll com filtro `name`, debounce) em vez de carregar tudo; carregue por demanda.
- **Estados**: `loading` no select enquanto busca; trate lista vazia ("nenhum X cadastrado") e erro.
- **Derivação automática**: quando selecionar uma entidade já resolve outros ids relacionados (ex.: catálogo → itemId + itemCatalogId), preencha-os via `setValue`, sem campo manual. Veja `src/modules/professional-item/components/form/input/professional-item.input.tsx`.
- **Datas/dinheiro**: use os componentes do projeto (DatePicker, CurrencyInput), não texto cru.
- **Enums**: select com rótulos amigáveis (ex.: 'Valor Fixo' / 'Percentual'), nunca o valor técnico do enum na tela.

## Ao construir/alterar um CRUD — checklist
1. Liste os campos do `Create.../Update...InputBodyDto` do SDK.
2. Para cada `*Id`: identifique a entidade alvo e use o hook `use-<entidade>` (ou crie o service/hook) para popular um Select com rótulo legível.
3. Sem `findAll` na entidade alvo? Use autocomplete por busca (findOne/find por nome) — ainda assim sem digitar id.
4. Nenhum `<Input>`/`register` deve apontar para um campo `*Id`. Hidden inputs de id são OK desde que preenchidos por seleção, nunca digitados.

## Auditoria (aplicar em todos os componentes existentes)
```bash
# candidatos a campo de ID cru em formulários
grep -rnE "register\(['\"][a-zA-Z]+Id['\"]\)|name=['\"][a-zA-Z]+Id['\"]" src/modules src/components/pages | grep -iv "Select\|Controller" 
```
Para cada ocorrência, troque o input de texto por um Select alimentado pelo hook da entidade referenciada (mantendo o id no form via seleção). Rode `npx tsc -p tsconfig.json --noEmit` ao final.
