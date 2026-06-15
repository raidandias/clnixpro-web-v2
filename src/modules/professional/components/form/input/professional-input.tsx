import React from 'react';
import InputMask from 'react-input-mask';
import { useFormContext, Controller } from 'react-hook-form';
import Input from '@/components/elements/form/input/Input';
import Textarea from '@/components/elements/form/textarea/Textarea';

interface InputMaskAdapterProps {
  error?: string;
  inputRef?: React.Ref<HTMLInputElement>;
  value?: string;
  [key: string]: any;
}

const InputMaskAdapter = React.forwardRef<HTMLInputElement, InputMaskAdapterProps>(
  ({ error, inputRef, value, ...props }, ref) => {
    return (
      <Input
        {...props}
        ref={inputRef || ref}
        icon="lucide:calendar"
        color="default"
        placeholder="Data de Nascimento"
        label="Data de Nascimento"
        error={error}
        value={value}
      />
    );
  },
);

InputMaskAdapter.displayName = 'InputMaskAdapter';

const MaskedInput = React.forwardRef<HTMLInputElement, any>(
  ({ value, ...props }, ref) => {
    return (
      <InputMask mask="99/99/9999" maskChar={null} value={value} {...props}>
        {(inputProps: any) => (
          <InputMaskAdapter
            {...inputProps}
            inputRef={ref}
            error={props.error}
            value={value}
          />
        )}
      </InputMask>
    );
  },
);

MaskedInput.displayName = 'MaskedInput';

interface ProfessionalInputProps {
  /**
   * Em modo de edição apenas a ocupação é editável (o back-end de update aceita
   * somente `ocupation`). Os demais campos são exibidos como somente leitura e o
   * campo de senha é ocultado.
   */
  isEdit?: boolean;
}

export default function ProfessionalInput({ isEdit = false }: ProfessionalInputProps) {
  const {
    register,
    control,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Nome"
            placeholder="Nome do profissional"
            error={errors.name?.message as string}
            icon="lucide:user"
            disabled={isEdit}
            {...register('name')}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Email"
            placeholder="Email do profissional"
            error={errors.email?.message as string}
            icon="lucide:mail"
            disabled={isEdit}
            {...register('email')}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        {!isEdit && (
          <div className="col-span-12 lg:col-span-6">
            <Input
              label="Senha"
              type="password"
              placeholder="Senha"
              error={errors.password?.message as string}
              icon="lucide:lock"
              {...register('password')}
            />
          </div>
        )}

        <div className={isEdit ? 'col-span-12' : 'col-span-12 lg:col-span-6'}>
          <Input
            label="Ocupação"
            placeholder="Ocupação do profissional"
            error={errors.ocupation?.message as string}
            icon="lucide:briefcase"
            {...register('ocupation')}
          />
        </div>
      </div>

      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-12 lg:col-span-6">
          <Controller
            name="dateOfBirth"
            control={control}
            render={({ field }) => (
              <MaskedInput
                error={errors.dateOfBirth?.message as string}
                disabled={isEdit}
                {...field}
              />
            )}
          />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <Input
            label="Foto"
            placeholder="URL da foto"
            error={errors.photo?.message as string}
            icon="lucide:image"
            disabled={isEdit}
            {...register('photo')}
          />
        </div>
      </div>

      <div className="grid grid-cols-6 gap-2">
        <div className="col-span-2 lg:col-span-2">
          <Input
            label="DDI"
            placeholder="DDI"
            error={errors.countryCodePhone?.message as string}
            icon="lucide:phone"
            disabled={isEdit}
            {...register('countryCodePhone')}
          />
        </div>

        <div className="col-span-2 lg:col-span-2">
          <Input
            label="DDD"
            placeholder="DDD"
            error={errors.areaCodePhone?.message as string}
            icon="lucide:phone"
            disabled={isEdit}
            {...register('areaCodePhone')}
          />
        </div>

        <div className="col-span-12 lg:col-span-4">
          <Input
            label="Telefone"
            placeholder="Número de telefone"
            error={errors.phoneNumber?.message as string}
            icon="lucide:phone"
            disabled={isEdit}
            {...register('phoneNumber')}
          />
        </div>
      </div>
    </div>
  );
}
