import { useEffect, useState } from 'react';
import { useFormContext, Controller } from 'react-hook-form';

// import HealthInsuranceService from '@/service/HealthInsuranceService';
import type { FindAllHealthInsuranceOutputDto } from '@/sdk/health-insurances/api';
import Select from '@/components/elements/form/select/Select';
import CurrencyInput from '@/components/elements/form/input/CurrencyInput';
import HealthInsuranceService from '@/service/HealthInsuranceService';

const ItemHealthInsuranceInput = () => {
  const [healthInsurances, setHealthInsurances] = useState<FindAllHealthInsuranceOutputDto['data']>([]);
  const [loading, setLoading] = useState(false);

  const {
    control,
    formState: { errors },
  } = useFormContext();

  useEffect(() => {
    const loadHealthInsurances = async () => {
      try {
        setLoading(true);
        const response = await HealthInsuranceService.findAll({
          page: '1',
          perPage: '100',
        });
        setHealthInsurances(response.data);
      } catch (error) {
        console.error('Erro ao carregar convênios:', error);
      } finally {
        setLoading(false);
      }
    };

    loadHealthInsurances();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      <Controller
        name="healthInsuranceId"
        control={control}
        render={({ field }) => (
          <Select
            label="Convênio"
            placeholder="Selecione um convênio"
            error={errors.healthInsuranceId?.message as string}
            shape="smooth"
            loading={loading}
            options={[
              { value: '', label: 'Selecione um convênio' },
              ...healthInsurances.map((insurance) => ({
                label: insurance.name,
                value: insurance.id,
              }))
            ]}
            {...field}
          />
        )}
      />

      <Controller
        name="paymentValue"
        control={control}
        render={({ field }) => (
          <CurrencyInput
            label="Valor"
            placeholder="Valor do convênio"
            error={errors.paymentValue?.message as string}
            {...field}
          />
        )}
      />
    </div>
  );
};

export default ItemHealthInsuranceInput;
