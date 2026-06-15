import React from 'react';
import { useFormContext, Controller } from 'react-hook-form';
import Input from '@/components/elements/form/input/Input';
import CurrencyInput from '@/components/elements/form/input/CurrencyInput';
import Textarea from '@/components/elements/form/textarea/Textarea';
import Select from '@/components/elements/form/select/Select';

const bodyMembersOptions = [
  { value: 'ARMS', label: 'Braços' },
  { value: 'SHOULDERS', label: 'Ombros' },
  { value: 'FOREARMS', label: 'Antebraços' },
  { value: 'HANDS', label: 'Mãos' },
  { value: 'STEM', label: 'Tronco' },
  { value: 'ABDOMEN', label: 'Abdômen' },
  { value: 'HIP', label: 'Quadril' },
  { value: 'THIGHS', label: 'Coxas' },
  { value: 'LEGS', label: 'Pernas' },
  { value: 'FEET', label: 'Pés' },
];

export default function ItemCatalogExamInput() {
  const {
    register,
    control,
    formState: { errors }
  } = useFormContext();

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <Input
        {...register('name')}
        label="Nome"
        placeholder="Nome do Exame"
        error={errors.name?.message as string}
      />

      <Input
        {...register('title')}
        label="Título"
        placeholder="Título do Exame"
        error={errors.title?.message as string}
      />

      <div className="md:col-span-2">
        <Textarea
          {...register('description')}
          label="Descrição"
          placeholder="Descrição do Exame"
          error={errors.description?.message as string}
        />
      </div>

      <Controller
        name="price"
        control={control}
        render={({ field: { onChange, value } }) => (
          <CurrencyInput
            label="Valor"
            placeholder="Valor do Exame"
            error={errors.price?.message as string}
            onChange={onChange}
            value={value}
          />
        )}
      />

      <Controller
        name="costPrice"
        control={control}
        render={({ field: { onChange, value } }) => (
          <CurrencyInput
            label="Valor de Custo"
            placeholder="Valor de Custo do Exame"
            error={errors.costPrice?.message as string}
            onChange={onChange}
            value={value}
          />
        )}
      />

      <Controller
        name="flagBenefit"
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select
            label="Benefício"
            placeholder="Selecione se tem benefício"
            error={errors.flagBenefit?.message as string}
            onChange={(e) => onChange(e.target.value === 'true')}
            value={value === undefined || value === null ? '' : String(value)}
            options={[
              { value: '', label: 'Selecione se tem benefício' },
              { value: 'true', label: 'Sim' },
              { value: 'false', label: 'Não' },
            ]}
          />
        )}
      />

      <Input
        {...register('duration')}
        type="number"
        label="Duração (minutos)"
        placeholder="Duração do Exame"
        error={errors.duration?.message as string}
      />

      <Controller
        name="bodyMembers"
        control={control}
        render={({ field: { onChange, value } }) => (
          <Select
            label="Membros do Corpo"
            placeholder="Selecione os membros"
            error={errors.bodyMembers?.message as string}
            onChange={onChange}
            value={value}
            options={bodyMembersOptions}
          />
        )}
      />

      <Input
        {...register('typeExam')}
        label="Tipo de Exame"
        placeholder="Tipo do Exame"
        error={errors.typeExam?.message as string}
      />

      <Input
        {...register('protocol')}
        label="Protocolo"
        placeholder="Protocolo do Exame"
        error={errors.protocol?.message as string}
      />

      <div className="md:col-span-2">
        <Textarea
          {...register('indications')}
          label="Indicações"
          placeholder="Indicações do Exame"
          error={errors.indications?.message as string}
        />
      </div>

      <div className="md:col-span-2">
        <Textarea
          {...register('observationForProfessional')}
          label="Observações para o Profissional"
          placeholder="Observações para o Profissional"
          error={errors.observationForProfessional?.message as string}
        />
      </div>

      <div className="md:col-span-2">
        <Textarea
          {...register('observationForPatient')}
          label="Observações para o Paciente"
          placeholder="Observações para o Paciente"
          error={errors.observationForPatient?.message as string}
        />
      </div>
    </div>
  );
}
