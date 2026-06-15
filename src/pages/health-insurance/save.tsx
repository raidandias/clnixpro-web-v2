import React, { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import InputMask from 'react-input-mask';
import * as yup from 'yup';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Input from '@/components/elements/form/input/Input';
import InputFile from '@/components/elements/form/input-file/InputFile';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';
import type { CreateFileOutputDto } from '@/sdk/files';
import { fileAPI, healthInsurenceAPI } from '@/sdk/api';
import { formatCurrencyFloat, formatInputAsCurrency, formatToCurrency } from '@/utils/currency';
import Message from '@/components/elements/base/message/Message';
import { notifyError, notifySuccess } from '@/utils/notify';
import { handleErrorForm } from '@/utils/handlerErrorForm';
import { useRouter } from 'next/router';
import { formatDate } from '@/utils/date';
import { isValid, parse } from 'date-fns';
import {
  CreateHealthInsuranceInputBodyDtoTypeReturnEnum,
  CreateHealthInsuranceOutputDtoTypeReturnEnum,
  UpdateHealthInsuranceOutputDtoTypeReturnEnum,
  type CreateHealthInsuranceInputBodyDto,
  type FindOneHealthInsuranceOutputDto,
  type UpdateHealthInsuranceInputBodyDto,
} from '@/sdk/health-insurances';
import 'react-loading-skeleton/dist/skeleton.css'
import { normalizeUrl } from '@/utils/normalizeUrl';
import downloadDocument from '@/utils/downloadDocument';
import { Icon } from '@iconify/react';

interface HealthInsuranceFormErrors {
  name: string;
  costPrice: string;
  dateOfBirthday: string;
  pathLogo: string;
  pathDocument: string;
  button: string;
}

const HealthInsuranceSave = () => {
  const router = useRouter();
  const { id } = router.query;

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);
  const [isLoadingFile, setIsLoadingFile] = useState<boolean>(false);
  const [fileData, setFileData] = useState<CreateFileOutputDto[]>([]);
  const [logoData, setLogoData] = useState<CreateFileOutputDto[]>([]);
  const [logoUrl, setLogoUrl] = useState<string>('/img/avatars/placeholder-file.png');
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
    initialFormHealthInsuranceData
  );

  const [formHealthInsuranceDataError, setFormHealthInsuranceDataError] = useState(
    initialFormHealthInsuranceDataError
  );

  const resetForm = () => {
    setFormHealthInsuranceData(initialFormHealthInsuranceData);
    setFormHealthInsuranceDataError(initialFormHealthInsuranceDataError);
    setFileData([]);
    setLogoData([]);
    setLogoUrl('/img/avatars/placeholder-file.png');
    setFlagCoperate(false);
    setTypeReturn(false);
  };

  const healthInsuranceSchema = yup.object().shape({
    name: yup.string().trim().required('Nome do convênio é obrigatório'),
    costPrice: yup.string().trim().required('Valor de renovação é obrigatório'),
    dateOfBirthday: yup
      .string()
      .trim()
      .required('Data de aniversário é obrigatória')
      .matches(
        /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/(19|20)\d\d$/,
        'Data deve estar no formato dd/mm/yyyy'
      )
      .test('is-valid-date', 'Data de aniversário inválida', (value) => {
        if (!value) return false;
        // Tenta parsear a data no formato 'dd/MM/yyyy'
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
    updatedError: Partial<HealthInsuranceFormErrors> = {}
  ) => {

    const errors: Partial<HealthInsuranceFormErrors> = {};

    try {
      await healthInsuranceSchema.validate(updatedFormData, { abortEarly: false });
    } catch (validationError) {
      if (validationError instanceof yup.ValidationError) {
        validationError.inner.forEach((error) => {
          if (error.path) {
            errors[error.path as keyof HealthInsuranceFormErrors] = error.message;
          }
        });
      }
    }

    Object.keys(updatedError).forEach((key) => {
      errors[key as keyof HealthInsuranceFormErrors] = updatedError[key as keyof HealthInsuranceFormErrors]!;
    });

    setFormHealthInsuranceDataError(errors as HealthInsuranceFormErrors);
  };

  const handleLogoUpload = async (payload: any) => {
    const updatedFormData = { ...formHealthInsuranceData };
    updatedFormData.pathLogo = payload[0]?.path ?? '';

    if (payload.length > 0) {
      const imageBlob = await searchFile(payload);
      await handleSetLogo(imageBlob)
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
    setIsLoadingFile(true)
    const fileBlob = await searchFile([{ path: pathDocument }]);
    setIsLoadingFile(false)
    return downloadDocument(fileBlob, name)
  };

  const submitFormData = async (closed: boolean) => {
    if (!id) {
      await healthInsuranceCreate(closed);
    } else {
      await healthInsuranceUpdate(id as string);
    }

    if (!closed) {
      router.push('/health-insurance');
    } else {
      router.push('/health-insurance/save').then(() => {
        window.location.reload();
        resetForm();
      });
    }
  };

  const healthInsuranceCreate = async (closed: boolean) => {
    setIsLoading(true);
    const data: CreateHealthInsuranceInputBodyDto = {
      name: formHealthInsuranceData.name,
      costPrice: formatCurrencyFloat(formHealthInsuranceData.costPrice),
      dateOfBirthday: formatDate(formHealthInsuranceData.dateOfBirthday, 'yyyy-mm-dd'),
      flagCoperate:
        formHealthInsuranceData.flagCoperate === 'true' ? true : false,
      pathDocument: formHealthInsuranceData.pathDocument,
      pathLogo: formHealthInsuranceData.pathLogo,
      typeReturn:
        formHealthInsuranceData.typeReturn as CreateHealthInsuranceInputBodyDtoTypeReturnEnum,
    };

    try {
      const createInsurance =
        await healthInsurenceAPI.healthInsuranceControllerCreate(data);
      const response = createInsurance.data;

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
      setTypeReturn(response.typeReturn === CreateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn ? true : false);

      // router.push(`/health-insurance/save/?id=${createInsurance.data.id}`);
      notifySuccess('Convênio criado com sucesso.');
    } catch (error: unknown) {
      //@ts-ignore
      handleErrorForm(error, notifyError, setFormHealthInsuranceDataError);
    } finally {
      setIsLoading(false);
    }
  };

  const healthInsuranceUpdate = async (id: string) => {
    setIsLoading(true);
    const data: UpdateHealthInsuranceInputBodyDto = {
      name: formHealthInsuranceData.name,
      costPrice: formatCurrencyFloat(formHealthInsuranceData.costPrice),
      dateOfBirthday: formatDate(formHealthInsuranceData.dateOfBirthday, 'yyyy-mm-dd'),
      flagCoperate:
        formHealthInsuranceData.flagCoperate === 'true' ? true : false,
      pathDocument: formHealthInsuranceData.pathDocument,
      pathLogo: formHealthInsuranceData.pathLogo,
      typeReturn:
        formHealthInsuranceData.typeReturn === UpdateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn
          ? UpdateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn
          : UpdateHealthInsuranceOutputDtoTypeReturnEnum.NotReturn,
    };

    try {
      const updateInsurance =
        await healthInsurenceAPI.healthInsuranceControllerUpdate(id, data);

      const response = updateInsurance.data;

      if (response.pathLogo) {
        const imageBlob = await searchFile([{ path: response.pathLogo }]);
        handleSetLogo(imageBlob);
      }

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
      setTypeReturn(response.typeReturn === CreateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn ? true : false);

      notifySuccess('Convênio atualizado com sucesso.');
    } catch (error: unknown) {
      //@ts-ignore
      handleErrorForm(error, notifyError, setFormHealthInsuranceDataError);
    } finally {
      setIsLoading(false);
    }
  };

  const healthInsuranceFindOne = async (id: string) => {
    setIsLoadingPage(true);

    try {
      const getInsurance = await healthInsurenceAPI.healthInsuranceControllerFindOne(id);
      const response: FindOneHealthInsuranceOutputDto = getInsurance.data;

      if (response.pathLogo) {
        const imageBlob = await searchFile([{ path: response.pathLogo }]);
        handleSetLogo(imageBlob);
      }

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
      setTypeReturn(response.typeReturn === CreateHealthInsuranceOutputDtoTypeReturnEnum.WithReturn ? true : false);

    } catch (error) {
      //@ts-ignore
      handleErrorForm(error, notifyError);
    } finally {
      setIsLoadingPage(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    healthInsuranceFindOne(id as string);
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
      button: formHealthInsuranceData.id ? '' : 'disabled',
    }));
  }, [formHealthInsuranceData.id]);

  if (isLoadingPage) {
    return (
      <Layout title="Carregando informações" color="muted">
        <main className="mx-auto max-w-7xl flex items-center justify-center">
          <div className="pt-8 text-center">
            <h1 className="mx-auto mb-4 text-base text-muted-400">
              Estamos carregando as informações
            </h1>
            <div className="md:col-span-10 sm:col-span-4 ltablet:col-span-4">
              <div role='status' className='flex animate-pulse'>
                <div className='ml-4 mt-2 w-full'>
                  <h3 className='h-3 bg-gray-300 rounded-full w-[620px] mb-4'></h3>
                  <p className='h-2 bg-gray-300 rounded-full w-[620px] mb-2.5'></p>
                  <p className='h-2 bg-gray-300 rounded-full w-[620px] mb-2.5'></p>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
                <div role='status' className='flex animate-pulse'>
                  <div className='ml-4 mt-2 w-full'>
                    <h3 className='h-3 bg-gray-300 rounded-full w-[620px] mb-4'></h3>
                    <p className='h-2 bg-gray-300 rounded-full w-[620px] mb-2.5'></p>
                    <p className='h-2 bg-gray-300 rounded-full w-[620px] mb-2.5'></p>
                  </div>
                </div>
              </div>

              <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
                <div role='status' className='flex animate-pulse'>
                  <div className='ml-4 mt-2 w-full'>
                    <h3 className='h-3 bg-gray-300 rounded-full w-[620px] mb-4'></h3>
                    <p className='h-2 bg-gray-300 rounded-full w-[620px] mb-2.5'></p>
                    <p className='h-2 bg-gray-300 rounded-full w-[620px] mb-2.5'></p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </Layout >
    );
  }

  return (
    <Layout title={id && formHealthInsuranceData.name ? formHealthInsuranceData.name : 'Novo convênio'} color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="mx-auto max-w-7xl">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light leading-[1.125] text-muted-800 dark:text-muted-100">
              {id && formHealthInsuranceData.name ? formHealthInsuranceData.name : 'Novo Convênio'}
            </h2>
          </div>
          <div>
            <ButtonLink href="/health-insurance/" color="muted">
              Gerenciar convênios
            </ButtonLink>
          </div>
        </div>

        <form className="space-y-16">
          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Logo
                </h3>
                <p className="max-w-xs text-sm text-muted-400 xs:max-w-xl">
                  Gerencie a logo do convênio ou carregue uma nova. Ter uma logo
                  atualizada e profissional ajuda a fortalecer a confiança dos
                  beneficiários e parceiros de saúde.
                </p>
                <div className="max-w-xs xs:max-w-xl">
                  {formHealthInsuranceDataError.pathLogo && (
                    <Message
                      icon="ph:warning-octagon-duotone"
                      color="danger"
                      label={formHealthInsuranceDataError.pathLogo}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12">
                    <Avatar
                      size="md"
                      shape="straight"
                      mask="blob"
                      src={logoUrl}
                    />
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
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Convênio
                </h3>
                <p className="max-w-xs text-sm text-muted-400 xs:max-w-xl">
                  Ajude-nos a conhecer melhor o seu convênio adicionando
                  informações essenciais, como o nome do convênio, data de
                  aniversário e valor de adesão.
                </p>

                <p className="max-w-xs text-sm text-muted-400 xs:max-w-xl">
                  Especifique se o convênio aceita retorno do paciente ou médico
                  cooperado.
                </p>

                <p className="max-w-xs text-sm text-muted-400 xs:max-w-xl">
                  Essas informações são importantes para garantir a precisão e a
                  confiança em nosso sistema.
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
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
                  <div className="col-span-12 md:col-span-6 ">
                    <InputMask
                      mask="99/99/9999"
                      value={formHealthInsuranceData.dateOfBirthday}
                      onChange={handleChange}
                    >
                      { //@ts-ignore
                        (inputProps: any) => {
                          // Retorna o JSX do Input com as propriedades recebidas
                          return (
                            <Input
                              {...inputProps} // Passa as propriedades de inputMask para o Input
                              icon="lucide:calendar"
                              color="default"
                              placeholder="Data de renovação"
                              label="Data de renovação"
                              name="dateOfBirthday"
                              value={formHealthInsuranceData.dateOfBirthday}
                              onChange={handleChange}
                              error={formHealthInsuranceDataError.dateOfBirthday}
                            />
                          );
                        }}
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
                      onChange={() => {
                        setFlagCoperate(!flagCoperate);
                      }}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <ToggleSwitch
                      id="typeReturn"
                      label="Retorno"
                      sublabel="Aceita retorno do paciente?"
                      color="primary"
                      checked={typeReturn}
                      onChange={() => {
                        setTypeReturn(!typeReturn);
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Documentação
                </h3>
                <p className="max-w-xs text-sm text-muted-400 xs:max-w-xl">
                  Carregue os documentos necessários para completar o cadastro
                  do seu convênio.
                </p>
                <p className="max-w-xs text-sm text-muted-400 xs:max-w-xl">
                  Certifique-se de incluir um arquivo como PDF.
                </p>
                <div className="max-w-xs xs:max-w-xl">
                  {formHealthInsuranceDataError.pathDocument && (
                    <Message
                      icon="ph:warning-octagon-duotone"
                      color="danger"
                      label={formHealthInsuranceDataError.pathDocument}
                    />
                  )}
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12">
                    <Avatar
                      size="md"
                      shape="straight"
                      mask="blob"
                      src="/img/icons/ms/pdf.svg"
                    />

                    {id && formHealthInsuranceData.pathDocument ?
                      <Button
                        type='button'
                        onClick={() => handleSetDocument(formHealthInsuranceData.pathDocument, formHealthInsuranceData.name)}
                        variant="solid"
                        shape="smooth"
                        color="primary"
                        className='mt-4'
                        loading={isLoadingFile}
                      >
                        <Icon
                          icon="lucide:download"
                          className="-ms-1 h-4 w-4" />
                        Baixar </Button> :
                      ""}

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
              </div>
            </div>
          </div>

          <div className="grid w-full grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
              <div className="mt-4 space-y-2">
                <h3 className="text-lg font-medium tracking-wide text-muted-800 dark:text-muted-100">
                  Acões
                </h3>
                <p className="max-w-xs text-sm text-muted-400">
                  o que deseja fazer agora?
                </p>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
              <div className="lg:max-w-xl">
                <div className="grid w-full grid-cols-12 gap-x-6 gap-y-4">
                  <div className="col-span-12">
                    <div className="mt-16 flex gap-4">
                      <ButtonLink
                        color="danger"
                        size="lg"
                        href="/health-insurance"
                        className="w-full"
                      >
                        Cancelar
                      </ButtonLink>
                      <Button
                        type="button"
                        color="default"
                        size="lg"
                        loading={isLoading}
                        className="w-full"
                        disabled={Object.values(
                          formHealthInsuranceDataError,
                        ).some((error) => error !== '')}
                        onClick={() => submitFormData(false)}
                      >
                        Salvar e sair
                      </Button>
                      <Button
                        type="button"
                        color="primary"
                        size="lg"
                        loading={isLoading}
                        className="w-full"
                        disabled={Object.values(
                          formHealthInsuranceDataError,
                        ).some((error) => error !== '')}
                        onClick={() => submitFormData(true)}
                      >
                        Salvar e cadastrar novo
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </main>
    </Layout>
  );
};

export default HealthInsuranceSave;