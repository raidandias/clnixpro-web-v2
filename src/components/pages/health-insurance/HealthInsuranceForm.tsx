import React, { useEffect, useState } from 'react';
import InputMask from 'react-input-mask';
import * as yup from 'yup';
import { isValid, parse } from 'date-fns';
import { Icon } from '@iconify/react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import Input from '@/components/elements/form/input/Input';
import InputFile from '@/components/elements/form/input-file/InputFile';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';
import Message from '@/components/elements/base/message/Message';
import { FormSkeleton } from '@/components/elements/base/skeleton';

import type { CreateFileOutputDto } from '@/sdk/files';
import { fileAPI, healthInsurenceAPI } from '@/sdk/api';
import {
  CreateHealthInsuranceInputBodyDtoTypeReturnEnum,
  CreateHealthInsuranceOutputDtoTypeReturnEnum,
  UpdateHealthInsuranceOutputDtoTypeReturnEnum,
  type CreateHealthInsuranceInputBodyDto,
  type FindOneHealthInsuranceOutputDto,
  type UpdateHealthInsuranceInputBodyDto,
} from '@/sdk/health-insurances';

import {
  formatCurrencyFloat,
  formatInputAsCurrency,
  formatToCurrency,
} from '@/utils/currency';
import { notifyError, notifySuccess } from '@/utils/notify';
import { handleErrorForm } from '@/utils/handlerErrorForm';
import { formatDate } from '@/utils/date';
import { normalizeUrl } from '@/utils/normalizeUrl';
import downloadDocument from '@/utils/downloadDocument';

import 'react-loading-skeleton/dist/skeleton.css';

interface HealthInsuranceFormErrors {
  name: string;
  costPrice: string;
  dateOfBirthday: string;
  pathLogo: string;
  pathDocument: string;
  button: string;
}

export interface HealthInsuranceFormProps {
  /** Quando informado, o formulario entra em modo edicao. */
  id?: string;
  /** Chamado apos salvar (criar/atualizar) com sucesso. */
  onSuccess?: () => void;
  /** Chamado ao cancelar/fechar o formulario. */
  onClose?: () => void;
}

const PLACEHOLDER_LOGO = '/img/avatars/placeholder-file.png';

const HealthInsuranceForm: React.FC<HealthInsuranceFormProps> = ({
  id,
  onSuccess,
  onClose,
}) => {
  const isEditMode = Boolean(id);

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);
  const [isLoadingFile, setIsLoadingFile] = useState<boolean>(false);
  const [fileData, setFileData] = useState<CreateFileOutputDto[]>([]);
  const [logoData, setLogoData] = useState<CreateFileOutputDto[]>([]);
  const [logoUrl, setLogoUrl] = useState<string>(PLACEHOLDER_LOGO);
  const [flagCoperate, setFlagCoperate] = useState(false);
  const [typeReturn, setTypeReturn] = useState(false);

  const initialFormHealthInsuranceData = {
    id: null as string | null,
    name: '',
    flagCoperate: '',
    costPrice: '',
    dateOfBirthday: '',
    pathDocument: '',
    pathLogo: '',
    typeReturn: '',
  };

  const initialFormHealthInsuranceDataError = {
    name: '',
    costPrice: '',
    dateOfBirthday: '',
    pathDocument: '',
    pathLogo: '',
    button: 'disabled',
  };

  const [formHealthInsuranceData, setFormHealthInsuranceData] = useState(
    initialFormHealthInsuranceData,
  );

  const [formHealthInsuranceDataError, setFormHealthInsuranceDataError] =
    useState(initialFormHealthInsuranceDataError);

  const healthInsuranceSchema = yup.object().shape({
    name: yup.string().trim().required('Nome do convênio é obrigatório'),
    costPrice: yup
      .string()
      .trim()
      .required('Valor de renovação é obrigatório'),
    dateOfBirthday: yup
      .string()
      .trim()
      .required('Data de aniversário é obrigatória')
      .matches(
        /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d\d$/,
        'Data deve estar no formato dd/mm/yyyy',
      )
      .test('is-valid-date', 'Data de aniversário inválida', (value) => {
        if (!value) return false;
        const parsedDate = parse(value, 'dd/MM/yyyy', new Date());
        return isValid(parsedDate);
      }),
    pathLogo: yup.string().trim().required('Logo é obrigatório'),
    pathDocument: yup.string().trim().required('Documento é obrigatório'),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const { name, value } = e.target;
    const updatedValue =
      name === 'costPrice' ? formatInputAsCurrency(value, 'BRL') : value;
    const updatedFormData = {
      ...formHealthInsuranceData,
      [name]: updatedValue,
    };

    setFormHealthInsuranceData(updatedFormData);
    handleFormHealthInsuranceDataError(updatedFormData);
  };

  const handleFormHealthInsuranceDataError = async (
    updatedFormData: Record<string, any>,
    updatedError: Partial<HealthInsuranceFormErrors> = {},
  ) => {
    const errors: Partial<HealthInsuranceFormErrors> = {};

    try {
      await healthInsuranceSchema.validate(updatedFormData, {
        abortEarly: false,
      });
    } catch (validationError) {
      if (validationError instanceof yup.ValidationError) {
        validationError.inner.forEach((error) => {
          if (error.path) {
            errors[error.path as keyof HealthInsuranceFormErrors] =
              error.message;
          }
        });
      }
    }

    Object.keys(updatedError).forEach((key) => {
      errors[key as keyof HealthInsuranceFormErrors] =
        updatedError[key as keyof HealthInsuranceFormErrors]!;
    });

    setFormHealthInsuranceDataError(errors as HealthInsuranceFormErrors);
  };

  const handleLogoUpload = async (payload: any) => {
    const updatedFormData = { ...formHealthInsuranceData };
    updatedFormData.pathLogo = payload[0]?.path ?? '';

    if (payload.length > 0) {
      const imageBlob = await searchFile(payload);
      await handleSetLogo(imageBlob);
    }

    if (logoData[0]?.path || payload[0]?.path) {
      setLogoData(payload);
      setFormHealthInsuranceData(updatedFormData);
      handleFormHealthInsuranceDataError(updatedFormData);
    }
  };

  const handleFileUpload = (payload: any) => {
    const updatedFormData = { ...formHealthInsuranceData };

    if (fileData[0]?.path || payload[0]?.path) {
      updatedFormData.pathDocument = payload[0]?.path ?? '';
      setFileData(payload);
      setFormHealthInsuranceData(updatedFormData);
      handleFormHealthInsuranceDataError(updatedFormData);
    }
  };

  const searchFile = async (fileUpload: any) => {
    const file = await fileAPI.fileControllerFindOne(fileUpload[0].path, {
      responseType: 'blob',
    });

    return file.data as Blob;
  };

  const generateURL = async (data: Blob): Promise<string> => {
    const urlLocal = URL.createObjectURL(data as Blob) as string;
    return normalizeUrl(urlLocal);
  };

  const handleSetLogo = async (imageBlob: Blob) => {
    const urlLocal = await generateURL(imageBlob);
    setLogoUrl(urlLocal);
  };

  const handleSetDocument = async (pathDocument: string, name?: string) => {
    setIsLoadingFile(true);
    const fileBlob = await searchFile([{ path: pathDocument }]);
    setIsLoadingFile(false);
    return downloadDocument(fileBlob, name);
  };

  const applyResponseToForm = (
    response:
      | FindOneHealthInsuranceOutputDto
      | {
          id: string;
          costPrice: number;
          dateOfBirthday: string;
          flagCoperate: boolean;
          name: string;
          pathDocument: string;
          pathLogo: string;
          typeReturn: string;
        },
  ) => {
    setFormHealthInsuranceData({
      id: response.id,
      costPrice: formatToCurrency(response.costPrice, 'BRL'),
      dateOfBirthday: formatDate(response.dateOfBirthday, 'dd/mm/yyyy'),
      flagCoperate: response.flagCoperate ? 'true' : 'false',
      name: response.name,
      pathDocument: response.pathDocument,
      pathLogo: response.pathLogo,
      typeReturn: response.typeReturn,
    });

    setFlagCoperate(response.flagCoperate);
    setTypeReturn(
      response.typeReturn ===
        CreateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn,
    );
  };

  const submitFormData = async () => {
    if (!isEditMode) {
      await healthInsuranceCreate();
    } else {
      await healthInsuranceUpdate(id as string);
    }
  };

  const healthInsuranceCreate = async () => {
    setIsLoading(true);
    const data: CreateHealthInsuranceInputBodyDto = {
      name: formHealthInsuranceData.name,
      costPrice: formatCurrencyFloat(formHealthInsuranceData.costPrice),
      dateOfBirthday: formatDate(
        formHealthInsuranceData.dateOfBirthday,
        'yyyy-mm-dd',
      ),
      flagCoperate: formHealthInsuranceData.flagCoperate === 'true',
      pathDocument: formHealthInsuranceData.pathDocument,
      pathLogo: formHealthInsuranceData.pathLogo,
      typeReturn:
        formHealthInsuranceData.typeReturn as CreateHealthInsuranceInputBodyDtoTypeReturnEnum,
    };

    try {
      const createInsurance =
        await healthInsurenceAPI.healthInsuranceControllerCreate(data);
      const response = createInsurance.data;

      applyResponseToForm(response);

      notifySuccess('Convênio criado com sucesso.');
      onSuccess?.();
    } catch (error: unknown) {
      //@ts-ignore
      handleErrorForm(error, notifyError, setFormHealthInsuranceDataError);
    } finally {
      setIsLoading(false);
    }
  };

  const healthInsuranceUpdate = async (insuranceId: string) => {
    setIsLoading(true);
    const data: UpdateHealthInsuranceInputBodyDto = {
      name: formHealthInsuranceData.name,
      costPrice: formatCurrencyFloat(formHealthInsuranceData.costPrice),
      dateOfBirthday: formatDate(
        formHealthInsuranceData.dateOfBirthday,
        'yyyy-mm-dd',
      ),
      flagCoperate: formHealthInsuranceData.flagCoperate === 'true',
      pathDocument: formHealthInsuranceData.pathDocument,
      pathLogo: formHealthInsuranceData.pathLogo,
      typeReturn:
        formHealthInsuranceData.typeReturn ===
        UpdateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn
          ? UpdateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn
          : UpdateHealthInsuranceOutputDtoTypeReturnEnum.NotReturn,
    };

    try {
      const updateInsurance =
        await healthInsurenceAPI.healthInsuranceControllerUpdate(
          insuranceId,
          data,
        );

      const response = updateInsurance.data;

      if (response.pathLogo) {
        const imageBlob = await searchFile([{ path: response.pathLogo }]);
        handleSetLogo(imageBlob);
      }

      applyResponseToForm(response);

      notifySuccess('Convênio atualizado com sucesso.');
      onSuccess?.();
    } catch (error: unknown) {
      //@ts-ignore
      handleErrorForm(error, notifyError, setFormHealthInsuranceDataError);
    } finally {
      setIsLoading(false);
    }
  };

  const healthInsuranceFindOne = async (insuranceId: string) => {
    setIsLoadingPage(true);

    try {
      const getInsurance =
        await healthInsurenceAPI.healthInsuranceControllerFindOne(insuranceId);
      const response: FindOneHealthInsuranceOutputDto = getInsurance.data;

      if (response.pathLogo) {
        const imageBlob = await searchFile([{ path: response.pathLogo }]);
        handleSetLogo(imageBlob);
      }

      applyResponseToForm(response);
    } catch (error) {
      //@ts-ignore
      handleErrorForm(error, notifyError);
    } finally {
      setIsLoadingPage(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    healthInsuranceFindOne(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    const updatedFormData = {
      ...formHealthInsuranceData,
      typeReturn: typeReturn
        ? CreateHealthInsuranceInputBodyDtoTypeReturnEnum.WithReturn
        : CreateHealthInsuranceInputBodyDtoTypeReturnEnum.NotReturn,
      flagCoperate: flagCoperate ? 'true' : 'false',
    };

    if (
      JSON.stringify(updatedFormData) !==
      JSON.stringify(formHealthInsuranceData)
    ) {
      setFormHealthInsuranceData(updatedFormData);
    }
  }, [flagCoperate, typeReturn, formHealthInsuranceData]);

  useEffect(() => {
    setFormHealthInsuranceDataError((prev) => ({
      ...prev,
      button: formHealthInsuranceData.id || isEditMode ? '' : 'disabled',
    }));
  }, [formHealthInsuranceData.id, isEditMode]);

  if (isLoadingPage) {
    return <FormSkeleton fields={5} />;
  }

  const isSubmitDisabled = Object.values(formHealthInsuranceDataError).some(
    (error) => error !== '',
  );

  return (
    <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
      {/* Logo */}
      <div className="grid w-full grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="space-y-1">
            <h3 className="text-sm font-medium tracking-wide text-muted-800 dark:text-muted-100">
              Logo
            </h3>
            <p className="text-xs text-muted-400">
              Gerencie a logo do convênio ou carregue uma nova.
            </p>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Avatar size="md" shape="straight" mask="blob" src={logoUrl} />
            <div className="flex-1">
              <InputFile
                id="single-logo-upload"
                acceptedFileTypes={['image/png', 'image/jpeg']}
                maxFileSize={200}
                label="Tamanho máximo: 2MB"
                labelAlt="Tipo de arquivo aceito: png, jpeg"
                spaced={false}
                color="none"
                onFileUpload={handleLogoUpload}
              />
            </div>
          </div>
          {formHealthInsuranceDataError.pathLogo && (
            <div className="mt-2">
              <Message
                icon="ph:warning-octagon-duotone"
                color="danger"
                label={formHealthInsuranceDataError.pathLogo}
              />
            </div>
          )}
        </div>
      </div>

      {/* Dados do convenio */}
      <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
        <div className="col-span-12">
          <Input
            label="Nome"
            placeholder="Ex: Amil"
            name="name"
            value={formHealthInsuranceData.name}
            onChange={handleChange}
            error={formHealthInsuranceDataError.name}
          />
        </div>
        <div className="col-span-12 md:col-span-6">
          <InputMask
            mask="99/99/9999"
            value={formHealthInsuranceData.dateOfBirthday}
            onChange={handleChange}
          >
            {
              //@ts-ignore
              (inputProps: any) => (
                <Input
                  {...inputProps}
                  icon="lucide:calendar"
                  color="default"
                  placeholder="Data de renovação"
                  label="Data de renovação"
                  name="dateOfBirthday"
                  value={formHealthInsuranceData.dateOfBirthday}
                  onChange={handleChange}
                  error={formHealthInsuranceDataError.dateOfBirthday}
                />
              )
            }
          </InputMask>
        </div>
        <div className="col-span-12 md:col-span-6">
          <Input
            label="Valor de renovação"
            placeholder="Ex: R$ 2.978,00"
            name="costPrice"
            value={formHealthInsuranceData.costPrice}
            onChange={handleChange}
            error={formHealthInsuranceDataError.costPrice}
          />
        </div>
        <div className="col-span-12 md:col-span-6">
          <ToggleSwitch
            id="flagCoperate"
            label="Cooperativa"
            sublabel="Aceita médico cooperado?"
            color="primary"
            checked={flagCoperate}
            onChange={() => setFlagCoperate(!flagCoperate)}
          />
        </div>
        <div className="col-span-12 md:col-span-6">
          <ToggleSwitch
            id="typeReturn"
            label="Retorno"
            sublabel="Aceita retorno do paciente?"
            color="primary"
            checked={typeReturn}
            onChange={() => setTypeReturn(!typeReturn)}
          />
        </div>
      </div>

      {/* Documentacao */}
      <div className="grid w-full grid-cols-12 gap-6">
        <div className="col-span-12">
          <div className="space-y-1">
            <h3 className="text-sm font-medium tracking-wide text-muted-800 dark:text-muted-100">
              Documentação
            </h3>
            <p className="text-xs text-muted-400">
              Carregue o contrato do convênio em formato PDF.
            </p>
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Avatar
              size="md"
              shape="straight"
              mask="blob"
              src="/img/icons/ms/pdf.svg"
            />
            <div className="flex-1">
              {isEditMode && formHealthInsuranceData.pathDocument ? (
                <Button
                  type="button"
                  onClick={() =>
                    handleSetDocument(
                      formHealthInsuranceData.pathDocument,
                      formHealthInsuranceData.name,
                    )
                  }
                  variant="solid"
                  shape="smooth"
                  color="primary"
                  className="mb-3"
                  loading={isLoadingFile}
                >
                  <Icon icon="lucide:download" className="-ms-1 h-4 w-4" />
                  Baixar contrato atual
                </Button>
              ) : null}

              <InputFile
                id="single-file-upload"
                acceptedFileTypes={['application/pdf']}
                maxFileSize={15000}
                label="Tamanho máximo: 15MB"
                labelAlt="Tipo de arquivo aceito: PDF"
                spaced={false}
                color="none"
                onFileUpload={handleFileUpload}
              />
            </div>
          </div>
          {formHealthInsuranceDataError.pathDocument && (
            <div className="mt-2">
              <Message
                icon="ph:warning-octagon-duotone"
                color="danger"
                label={formHealthInsuranceDataError.pathDocument}
              />
            </div>
          )}
        </div>
      </div>

      {/* Acoes */}
      <div className="flex flex-col-reverse gap-3 border-t border-muted-200 pt-5 dark:border-muted-700 sm:flex-row sm:justify-end">
        <Button
          type="button"
          color="muted"
          shape="smooth"
          className="w-full sm:w-auto"
          onClick={() => onClose?.()}
        >
          Cancelar
        </Button>
        <Button
          type="button"
          color="primary"
          shape="smooth"
          loading={isLoading}
          className="w-full sm:w-auto"
          disabled={isSubmitDisabled}
          onClick={() => submitFormData()}
        >
          {isEditMode ? 'Salvar alterações' : 'Cadastrar convênio'}
        </Button>
      </div>
    </form>
  );
};

export default HealthInsuranceForm;
