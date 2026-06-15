import React, { useState } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import InputMask from 'react-input-mask';

import MinimalLayout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Input from '@/components/elements/form/input/Input';
import Progress from '@/components/elements/base/progress/Progress';
import { signupAPI } from '@/sdk/api';
import type { CreateSignupInputBodyDto } from '@/sdk/auth';
import { Toaster } from 'react-hot-toast';
import { handleErrorForm } from '@/utils/handlerErrorForm';
import { setCookie } from '@/utils/cookieManager';
import { validateEmail } from '@/utils/validateEmail';
import { validateCNPJ } from '@/utils/validateCNPJ';
import { notifyError } from '@/utils/notify';

export default function AuthWizard() {
  const [step, setStep] = useState(1);
  const [load, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    companyName: '',
    companyDocument: '',
  });

  const [formUserDataError, setFormUserDataError] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    button: 'disabled',
  });

  const [formCompanyDataError, setFormCompanyDataError] = useState({
    companyName: '',
    companyDocument: '',
    button: 'disabled',
  });

  function getProgress() {
    switch (step) {
      case 1:
        return 0;
      case 2:
        return 33.33;
      case 3:
        return 66.66;
      case 4:
        return 100;
      default:
        return 0;
    }
  }

  const handleChange = (e: any) => {
    e.preventDefault();

    const { name, value } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: name === 'email' ? value.toLowerCase() : value,
    };
    setFormData(updatedFormData);

    if (name == 'companyName' || name == 'companyDocument') {
      handleFormCompanyDataError(updatedFormData);
    } else {
      handleFormUserDataError(updatedFormData);
    }
  };

  const handleFormUserDataError = (
    updatedFormData: any,
    updatedError?: any,
  ) => {
    const errors: any = {};

    if (!updatedFormData.firstName.trim()) {
      errors.firstName = 'Primeiro nome é obrigatório';
    } else if (updatedError?.firstName) {
      errors.firstName = updatedError.firstName;
    } else {
      errors.firstName = '';
    }

    if (!updatedFormData.lastName.trim()) {
      errors.lastName = 'Segundo nome é obrigatório';
    } else if (updatedError?.lastName) {
      errors.lastName = updatedError.lastName;
    } else {
      errors.lastName = '';
    }

    if (!updatedFormData.email.trim()) {
      errors.email = 'E-mail é obrigatório';
    } else if (updatedError?.email) {
      errors.email = updatedError.email;
    } else if (!validateEmail(updatedFormData.email)) {
      errors.email = 'E-mail inválido';
    } else {
      errors.email = '';
    }

    if (!updatedFormData.password.trim()) {
      errors.password = 'Senha é obrigatória';
    } else if (updatedError?.password) {
      errors.password = updatedError.password;
    } else {
      errors.password = '';
    }

    if (updatedFormData.password && !updatedFormData.confirmPassword.trim()) {
      errors.confirmPassword = 'Confirmação de senha é obrigatória';
    } else if (updatedFormData.password !== updatedFormData.confirmPassword) {
      errors.confirmPassword = 'Senhas não são iguais';
    } else if (updatedError?.confirmPassword) {
      errors.confirmPassword = updatedError.confirmPassword;
    } else {
      errors.confirmPassword = '';
    }

    setFormUserDataError(errors);
  };

  const handleFormCompanyDataError = (
    updatedFormData: any,
    updatedError?: any,
  ) => {
    const errors: any = {};

    if (!updatedFormData.companyName.trim()) {
      errors.companyName = 'Nome da empresa é obrigatório';
    } else if (updatedError?.companyName) {
      errors.companyName = updatedError.companyName;
    } else {
      errors.companyName = '';
    }

    if (!updatedFormData.companyDocument.trim()) {
      errors.companyDocument = 'CNPJ da empresa é obrigatório';
    } else if (!validateCNPJ(updatedFormData.companyDocument)) {
      errors.companyDocument = 'CNPJ inválido';
    } else if (updatedError?.companyDocument) {
      errors.companyDocument = updatedError.companyDocument;
    } else {
      errors.companyDocument = '';
    }

    setFormCompanyDataError(errors);
  };

  const handleRoleChange = (role: string) => {
    setFormData({ ...formData, role });
  };

  const submitFormData = async () => {
    setLoading(true);

    const data: CreateSignupInputBodyDto = {
      name: formData.firstName + ' ' + formData.lastName,
      email: formData.email,
      document: '00000000000',
      password: formData.password,
      dateBirth: '1995-40-02',
      gender: 'MALE',
      lgpd: true,
      terms: true,
      itFound: 'Internet',
      companyName: formData.companyName,
      companyDocument: formData.companyDocument,
    };

    try {
      const signup = await signupAPI.signupControllerCreate(data);
      setCookie('token', signup.data.access_token);
      setCookie('refresh', signup.data.refresh_token);
      setStep(4);
    } catch (error: unknown) {
      handleErrorForm(
        error,
        notifyError,
        //@ts-ignore
        setFormCompanyDataError,
        setFormUserDataError,
      );
      setStep(1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MinimalLayout title="Criar Conta" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="relative min-h-screen">
        <MinimalHeader />
        <div className="absolute inset-x-0 top-24 z-10 mx-auto max-w-xs md:max-w-md lg:top-20 lg:max-w-lg ltablet:max-w-md">
          <div className="relative flex w-full">
            <Progress size="sm" color="primary" value={getProgress()} />

            <button
              type="button"
              className={`absolute -start-2 -top-4 flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white transition-colors duration-300 dark:bg-muted-950
                ${step >= 1
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
                }
              `}
              onClick={() => setStep(1)}
            >
              <Icon icon="ph:user-duotone" className="h-4 w-4" />
            </button>

            <button
              type="button"
              className={`absolute -top-4 start-[calc(33.33%_-_1.25rem)] flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${step >= 2
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
                }
              `}
              onClick={() => setStep(2)}
            >
              <Icon icon="ph:crown-duotone" className="h-4 w-4" />
            </button>

            <button
              type="button"
              className={`absolute -top-4 start-[calc(66.66%_-_1.25rem)] flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${step >= 3
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
                }
              `}
              onClick={() => setStep(3)}
            >
              <Icon icon="ph:sketch-logo-duotone" className="h-4 w-4" />
            </button>

            <button
              type="button"
              className={`absolute -end-2 -top-4 flex h-10 w-10 items-center justify-center rounded-full border-[1.4px] bg-white dark:bg-muted-950
              ${step >= 4
                  ? 'border-primary-500 text-primary-500'
                  : 'border-muted-200 text-muted-400 dark:border-muted-800'
                }
              `}
            >
              <Icon icon="ph:flag-duotone" className="h-4 w-4" />
            </button>
          </div>
        </div>
        <form
          action="#"
          method="POST"
          className="relative mx-auto flex min-h-screen max-w-4xl flex-col items-stretch pt-36"
        >
          {step === 1 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Criar uma conta
                </h2>
                <p className="text-sm text-muted-400">
                  Comece fornecendo credenciais para criar sua conta
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-lg rounded px-8 pb-8">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      icon="lucide:user"
                      color="default"
                      placeholder=""
                      label="Primeiro Nome"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      error={formUserDataError.firstName}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      icon="lucide:user"
                      color="default"
                      placeholder=""
                      label="Segundo Nome"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      error={formUserDataError.lastName}
                    />
                  </div>
                  <div className="col-span-12">
                    <Input
                      icon="lucide:mail"
                      label="Email"
                      placeholder=""
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      error={formUserDataError.email}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      type="password"
                      icon="lucide:lock"
                      color="default"
                      placeholder=""
                      label="Senha"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      error={formUserDataError.password}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      type="password"
                      icon="lucide:lock"
                      color="default"
                      placeholder=""
                      label="Confirmar senha"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      error={formUserDataError.confirmPassword}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <Button
                    type="button"
                    color="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => setStep(2)}
                    disabled={Object.values(formUserDataError).some(
                      (error) => error !== '',
                    )}
                  >
                    Continuar
                  </Button>
                </div>
                <hr className="my-6 border-t border-muted-200 dark:border-muted-800" />
                <div className="text-center">
                  <p className="mt-8 space-x-2 font-sans text-sm leading-5 text-muted-600 dark:text-muted-400">
                    <span>Está tendo algum problema?</span>
                    <Link
                      href="https://wa.me/5519981215914?text=Estou%20com%20problemas%20para%20cadastrar%20uma%20conta%20nova."
                      className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                    >
                      Contate-nos
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 2 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Selecione uma função
                </h2>
                <p className="text-sm text-muted-400">
                  Escolha uma das seguintes funções para continuar
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-3xl rounded px-4 pb-8 md:px-8">
                <div className="px-8">
                  <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-ceo"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={formData.role === 'ceo'}
                        onChange={() => {
                          handleRoleChange('ceo');
                        }}
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/1.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <IconBox
                                variant="solid"
                                size="xs"
                                shape="straight"
                                mask="deca"
                                icon="twemoji:1st-place-medal"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          CEO
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-manager"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={formData.role === 'manager'}
                        onChange={() => {
                          handleRoleChange('manager');
                        }}
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/4.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <IconBox
                                variant="solid"
                                size="xs"
                                shape="straight"
                                color="muted"
                                mask="deca"
                                icon="twemoji:bell"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Gerente
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-healthcare-professional"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={formData.role === 'healthcare-professional'}
                        onChange={() => {
                          handleRoleChange('healthcare-professional');
                        }}
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/7.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <IconBox
                                variant="solid"
                                size="xs"
                                shape="straight"
                                color="muted"
                                mask="deca"
                                icon="twemoji:hospital"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Profisional de Saúde
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-administrative"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={formData.role === 'administrative'}
                        onChange={() => {
                          handleRoleChange('administrative');
                        }}
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/10.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <IconBox
                                variant="solid"
                                size="xs"
                                shape="straight"
                                color="warning"
                                mask="deca"
                                icon="ph:star"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Administrativo
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-front-desk"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={formData.role === 'front-desk'}
                        onChange={() => {
                          handleRoleChange('front-desk');
                        }}
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/12.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <IconBox
                                variant="solid"
                                size="xs"
                                shape="straight"
                                color="muted"
                                mask="deca"
                                icon="twemoji:spiral-calendar"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Recepção
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <input
                        type="radio"
                        name="role"
                        id="role-commercial"
                        className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={formData.role === 'commercial'}
                        onChange={() => {
                          handleRoleChange('commercial');
                        }}
                      />
                      <div className="relative text-center grayscale transition-all duration-300 peer-checked:grayscale-0">
                        <Avatar
                          src="/img/avatars/15.svg"
                          size="lg"
                          className="mx-auto mb-2"
                        >
                          <div className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-muted-950">
                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-muted-100 dark:bg-muted-900">
                              <IconBox
                                variant="solid"
                                size="xs"
                                shape="straight"
                                color="muted"
                                mask="deca"
                                icon="twemoji:money-bag"
                              />
                            </div>
                          </div>
                        </Avatar>
                        <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          Comercial
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mx-auto mt-12 max-w-sm">
                    <div className="flex w-full gap-4">
                      <Button
                        type="button"
                        size="lg"
                        className="w-full"
                        onClick={() => setStep(1)}
                      >
                        Voltar
                      </Button>
                      <Button
                        type="button"
                        color="primary"
                        size="lg"
                        className="w-full"
                        onClick={() => setStep(3)}
                        disabled={formData.role === ''}
                      >
                        Continuar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 3 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Conte-nos mais sobre sua empresa
                </h2>
                <p className="text-sm text-muted-400">
                  Adicione algumas informações relevantes sobre a sua empresa
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-lg rounded px-8 pb-8">
                <div className="grid grid-cols-12 gap-4">
                  <div className="col-span-12 md:col-span-6">
                    <Input
                      icon="lucide:briefcase-business"
                      color="default"
                      placeholder=""
                      label="Nome da sua empresa"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      error={formCompanyDataError.companyName}
                    />
                  </div>
                  <div className="col-span-12 md:col-span-6">
                    <InputMask
                      mask="99.999.999/9999-99" // Definindo a máscara do CNPJ
                      value={formData.companyDocument}
                      onChange={handleChange}
                    >
                      {
                        //@ts-ignore
                        (inputProps: any) => {
                          return (
                            <Input
                              {...inputProps} // Passando as propriedades de inputMask para o Input
                              icon="lucide:layers"
                              color="default"
                              placeholder=""
                              label="CNPJ"
                              name="companyDocument"
                              value={formData.companyDocument}
                              onChange={handleChange}
                              error={formCompanyDataError.companyDocument}
                            />
                          );
                        }}
                    </InputMask>
                  </div>
                </div>
                <div className="mt-12 flex w-full gap-4">
                  <Button
                    type="button"
                    size="lg"
                    className="w-full"
                    onClick={() => setStep(2)}
                  >
                    Voltar
                  </Button>
                  <Button
                    type="button"
                    color="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => submitFormData()}
                    loading={load === true}
                    disabled={Object.values(formCompanyDataError).some(
                      (error) => error !== '',
                    )}
                  >
                    Continuar
                  </Button>
                </div>
                <hr className="my-6 border-t border-muted-200 dark:border-muted-800" />
                <div className="text-center">
                  <p className="mt-8 space-x-2 font-sans text-sm leading-5 text-muted-600 dark:text-muted-400">
                    <span>Está tendo algum problema?</span>
                    <Link
                      href="https://wa.me/5519981215914?text=Estou%20com%20problemas%20para%20cadastrar%20uma%20conta%20nova."
                      className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                    >
                      Contate-nos
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            ''
          )}

          {step === 4 ? (
            <div>
              <div className="mb-12 space-y-1 text-center font-sans">
                <h2 className="text-2xl font-light text-muted-800 dark:text-muted-100">
                  Parece que está tudo pronto
                </h2>
                <p className="text-sm text-muted-400">
                  Obrigado por criar uma conta conosco
                </p>
              </div>

              <div className="mx-auto mb-4 w-full max-w-lg rounded px-8 pb-8">
                <Card color="contrast" className="p-6 text-center font-sans">
                  <IconBox
                    icon="ph:check-circle-duotone"
                    variant="pastel"
                    color="success"
                    className="mx-auto mb-4"
                  />
                  <h3 className="mb-1 text-lg font-light text-muted-800 dark:text-muted-100">
                    Conta criada
                  </h3>
                  <p className="text-sm text-muted-500 dark:text-muted-400">
                    Ótimo, você criou sua conta com sucesso. Você pode começar
                    imediatamente a gerenciar a sua clínica.
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <ButtonLink
                      href="/dashboard-finance"
                      color="primary"
                      className="w-full"
                    >
                      Vá para o painel
                    </ButtonLink>
                  </div>
                </Card>
              </div>
            </div>
          ) : (
            ''
          )}
        </form>
      </main>
    </MinimalLayout>
  );
}
