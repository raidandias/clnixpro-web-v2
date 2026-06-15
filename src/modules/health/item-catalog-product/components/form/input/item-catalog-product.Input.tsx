// parte1-inputs.tsx

import React from 'react';
import InputMask from 'react-input-mask';
import { useFormContext, Controller } from 'react-hook-form';
import Input from '@/components/elements/form/input/Input';
import CurrencyInput from '@/components/elements/form/input/CurrencyInput';
import Textarea from '@/components/elements/form/textarea/Textarea';

interface InputMaskAdapterProps {
  error?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  value?: string;
  [key: string]: any;
}

const InputMaskAdapter = React.forwardRef<HTMLInputElement, InputMaskAdapterProps>(({ error, inputRef, value, ...props }, ref) => {
  return (
    <Input
      {...props}
      ref={inputRef || ref}
      icon="lucide:calendar"
      color="default"
      placeholder="Data de Validade"
      label="Data de Validade"
      error={error}
      value={value}
    />
  );
});

InputMaskAdapter.displayName = 'InputMaskAdapter';

const MaskedInput = React.forwardRef<HTMLInputElement, any>(({ value, ...props }, ref) => {
  return (
    <InputMask mask="99/99/9999" maskChar={null} value={value} {...props}>
      {(inputProps: any) => (
        <InputMaskAdapter {...inputProps} inputRef={ref} error={props.error} value={value} />
      )}
    </InputMask>
  );
});

MaskedInput.displayName = 'MaskedInput';

export default function ItemProductInput() {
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
            label="Nome"
            placeholder="Nome do produto"
            error={errors.name?.message as string}
            icon="lucide:package"
            {...register('name')}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Título"
            placeholder="Título do produto"
            error={errors.title?.message as string}
            icon="lucide:text"
            {...register('title')}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12">
          <Textarea
            label="Descrição"
            placeholder="Descrição do produto"
            error={errors.description?.message as string}
            {...register('description')}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <CurrencyInput
                label="Valor de Venda"
                placeholder="Valor de venda"
                error={errors.price}
                icon="lucide:dollar-sign"
                {...field}
              />
            )}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="costPrice"
            control={control}
            render={({ field }) => (
              <CurrencyInput
                label="Valor de Custo"
                placeholder="Valor de custo"
                error={errors.costPrice}
                icon="lucide:dollar-sign"
                {...field}
              />
            )}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Fabricante"
            placeholder="Nome do fabricante"
            error={errors.manufacturer?.message as string}
            icon="lucide:factory"
            {...register('manufacturer')}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="expiryAt"
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <MaskedInput
                value={value}
                onChange={onChange}
                error={error?.message}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
}