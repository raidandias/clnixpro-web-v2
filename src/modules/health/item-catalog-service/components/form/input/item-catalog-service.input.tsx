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

export default function ItemCatalogServiceInput() {
  const {
    register,
    control,
    formState: { errors }
  } = useFormContext();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Input
            {...register('name')}
            label="Nome"
            placeholder="Nome do Procedimento"
            error={errors.name?.message as string}
            icon="lucide:package"
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Input
            {...register('title')}
            label="Título"
            placeholder="Título do Procedimento"
            error={errors.title?.message as string}
            icon="lucide:text"
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12">
          <Textarea
            {...register('description')}
            label="Descrição"
            placeholder="Descrição do Procedimento"
            error={errors.description?.message as string}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="price"
            control={control}
            render={({ field: { onChange, value } }) => (
              <CurrencyInput
                label="Valor"
                placeholder="Valor do Procedimento"
                error={errors.price?.message as string}
                onChange={onChange}
                value={value}
                icon="lucide:dollar-sign"
              />
            )}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="costPrice"
            control={control}
            render={({ field: { onChange, value } }) => (
              <CurrencyInput
                label="Valor de Custo"
                placeholder="Valor de Custo do Procedimento"
                error={errors.costPrice?.message as string}
                onChange={onChange}
                value={value}
                icon="lucide:dollar-sign"
              />
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-4 lg:col-span-4">
          <Controller
            name="flagBenefit"
            control={control}
            render={({ field }) => (
              <Select
                label="Benefício"
                placeholder="Selecione se tem benefício"
                error={errors.flagBenefit?.message as string}
                onChange={(e) => field.onChange(e.target.value === 'true')}
                value={field.value?.toString() || ''}
                options={[
                  { value: 'true', label: 'Sim' },
                  { value: 'false', label: 'Não' },
                ]}
              />
            )}
          />
        </div>

        <div className="col-span-4 lg:col-span-4">
          <Input
            {...register('duration')}
            type="number"
            label="Duração"
            placeholder="Duração em minutos"
            error={errors.duration?.message as string}
            icon="lucide:clock"
          />
        </div>

        <div className="col-span-4 lg:col-span-4">
          <Controller
            name="bodyMembers"
            control={control}
            render={({ field: { onChange, value } }) => (
              <Select
                label="Membros do Corpo"
                placeholder="Selecione os membros do corpo"
                error={errors.bodyMembers?.message as string}
                onChange={onChange}
                value={value}
                options={bodyMembersOptions}
              />
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">

      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-6">
          <Textarea
            {...register('observationForProfessional')}
            label="Observação para o Profissional"
            placeholder="Observação para o Profissional"
            error={errors.observationForProfessional?.message as string}
          />
        </div>
        <div className="col-span-6">
          <Textarea
            {...register('observationForPatient')}
            label="Observação para o Paciente"
            placeholder="Observação para o Paciente"
            error={errors.observationForPatient?.message as string}
          />
        </div>
      </div>
    </div>
  );
}
