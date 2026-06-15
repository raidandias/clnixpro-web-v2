import { useEffect, useState } from 'react';
import { useFormContext, Controller } from 'react-hook-form';

import Select from '@/components/elements/form/select/Select';
import CurrencyInput from '@/components/elements/form/input/CurrencyInput';
import ItemProductService from '@/modules/health/item-catalog-product/item-product.service';
import ItemCatalogExamService from '@/modules/health/item-catalog-exam/item-catalog-exam.service';
import ItemCatalogServiceService from '@/modules/health/item-catalog-service/item-catalog-service.service';
import { CreateProfessionalItemInputBodyDtoFormOfPaymentEnum } from '@/sdk/professionals/api';
import { formatToCurrency } from '@/utils/currency';

// O back-end não embute o catálogo no item "puro"; os catálogos (com itemId,
// name e costPrice) vivem nos endpoints ItemCatalog{Product,Exam,Service}.
// Selecionar uma entrada de catálogo nos dá tudo: itemCatalogId (= id do
// catálogo) e itemId (= catalog.itemId), além do preço para exibição.
interface CatalogOption {
  id: string;
  itemId: string;
  name: string;
  costPrice: number;
}

const ProfessionalItemInput = () => {
  const [catalogs, setCatalogs] = useState<CatalogOption[]>([]);
  const [loading, setLoading] = useState(false);

  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();

  const formOfPayment = watch('formOfPayment');

  useEffect(() => {
    const loadCatalogs = async () => {
      try {
        setLoading(true);
        const params = { page: '1', perPage: '100' };

        const [products, exams, services] = await Promise.all([
          ItemProductService.findAll(params).then((r) => r.data).catch(() => []),
          ItemCatalogExamService.findAll(params).then((r) => r.data).catch(() => []),
          ItemCatalogServiceService.findAll(params).then((r) => r.data).catch(() => []),
        ]);

        const normalized: CatalogOption[] = [...products, ...exams, ...services].map(
          (c) => ({
            id: c.id,
            itemId: c.itemId,
            name: c.name,
            costPrice: Number(c.costPrice),
          }),
        );

        setCatalogs(normalized);
      } catch (error) {
        console.error('Erro ao carregar catálogos:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCatalogs();
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      <Controller
        name="itemCatalogId"
        control={control}
        render={({ field }) => (
          <Select
            label="Item / Catálogo"
            placeholder="Selecione um item"
            error={(errors.itemCatalogId?.message || errors.itemId?.message) as string}
            shape="smooth"
            loading={loading}
            options={[
              { value: '', label: 'Selecione um item' },
              ...catalogs.map((c) => ({
                label: `${c.name} - ${formatToCurrency(c.costPrice)}`,
                value: c.id,
              })),
            ]}
            {...field}
            onChange={(e) => {
              // Atualiza itemCatalogId e deriva o itemId do catálogo escolhido.
              field.onChange(e);
              const selected = catalogs.find((c) => c.id === e.target.value);
              setValue('itemId', selected?.itemId ?? '', { shouldValidate: true });
            }}
          />
        )}
      />

      <Controller
        name="formOfPayment"
        control={control}
        render={({ field }) => (
          <Select
            label="Tipo de Pagamento"
            placeholder="Selecione o tipo"
            error={errors.formOfPayment?.message as string}
            shape="smooth"
            options={[
              { value: '', label: 'Selecione o tipo' },
              { value: CreateProfessionalItemInputBodyDtoFormOfPaymentEnum.Fixed, label: 'Valor Fixo' },
              { value: CreateProfessionalItemInputBodyDtoFormOfPaymentEnum.Percentage, label: 'Percentual' },
            ]}
            {...field}
          />
        )}
      />

      {formOfPayment === CreateProfessionalItemInputBodyDtoFormOfPaymentEnum.Fixed ? (
        <Controller
          name="paymentValue"
          control={control}
          render={({ field }) => (
            <CurrencyInput
              label="Valor"
              placeholder="Valor fixo"
              error={errors.paymentValue?.message as string}
              {...field}
            />
          )}
        />
      ) : formOfPayment === CreateProfessionalItemInputBodyDtoFormOfPaymentEnum.Percentage ? (
        <Controller
          name="percentageValue"
          control={control}
          render={({ field }) => (
            <CurrencyInput
              label="Porcentagem"
              placeholder="Valor em porcentagem"
              error={errors.percentageValue?.message as string}
              {...field}
            />
          )}
        />
      ) : null}

      <Controller
        name="itemId"
        control={control}
        render={({ field }) => <input type="hidden" {...field} />}
      />
    </div>
  );
};

export default ProfessionalItemInput;
