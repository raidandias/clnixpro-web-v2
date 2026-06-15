import Link from 'next/link';

import MinimalLayout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import { useEffect, useState } from 'react';
import { validateEmail } from '@/utils/validateEmail';
import type {
  ChangePasswordUserResetPasswordInputBodyDto,
  SendResetCodeUserResetPasswordInputBodyDto,
  VerifyResetCodelUserResetPasswordInputBodyDto,
} from '@/sdk/auth';
import { resetPasswordAPI } from '@/sdk/api';
import { notifyError, notifySuccess } from '@/utils/notify';
import { handleErrorForm } from '@/utils/handlerErrorForm';
import { Toaster } from 'react-hot-toast';
import InputOtp from '@/components/elements/form/input-otp/InputOtp';
import { Icon } from '@iconify/react';
import { useRouter } from 'next/router';

export default function Login() {
  const [step, setStep] = useState(1);
  const [load, setLoading] = useState(false);

  const [otp, setOtp] = useState('');
  const [isOtpValid, setIsOtpValid] = useState<boolean | null>(null);
  const [otpError, setOtpError] = useState<boolean>(false);

  const router = useRouter();

  const [formEmailData, setFormEmailData] = useState({
    email: '',
  });

  const [formEmailDataError, setFormEmailDataError] = useState<{
    [key: string]: string;
  }>({
    email: '',
    button: 'disabled',
  });

  const [formPasswordData, setFormPasswordData] = useState({
    newPassword: '',
    newPasswordConfirmation: '',
  });

  const [formPasswordDataError, setFormPasswordDataError] = useState<{
    [key: string]: string;
  }>({
    newPassword: '',
    newPasswordConfirmation: '',
    button: 'disabled',
  });

  const handleOtpChange = (value: string) => {
    const cleanedValue = value.replace(/\s+/g, '');
    setOtp(cleanedValue);
  };

  const handleEmailChange = (e: any) => {
    e.preventDefault();

    const { name, value } = e.target;

    const updatedFormData = {
      ...formEmailData,
      [name]: name === 'email' ? value.toLowerCase() : value,
    };
    setFormEmailData(updatedFormData);

    handleFormEmailDataError(updatedFormData);
  };

  const handlePasswordChange = (e: any) => {
    e.preventDefault();

    const { name, value } = e.target;

    const updatedFormData = {
      ...formPasswordData,
      [name]: name === 'email' ? value.toLowerCase() : value,
    };
    setFormPasswordData(updatedFormData);

    handleFormPasswordDataError(updatedFormData);
  };

  const handleFormEmailDataError = (
    updatedFormData: any,
    updatedError?: any,
  ) => {
    const errors: any = {};

    if (!updatedFormData.email.trim()) {
      errors.email = 'E-mail é obrigatório';
    } else if (updatedError?.email) {
      errors.email = updatedError.email;
    } else if (!validateEmail(updatedFormData.email)) {
      errors.email = 'E-mail inválido';
    } else {
      errors.email = '';
    }

    setFormEmailDataError(errors);
  };

  const handleFormPasswordDataError = (
    updatedFormData: any,
    updatedError?: any,
  ) => {
    const errors: any = {};

    if (!updatedFormData.newPassword.trim()) {
      errors.newPassword = 'Senha é obrigatória';
    } else if (updatedError?.newPassword) {
      errors.newPassword = updatedError.newPassword;
    } else {
      errors.newPassword = '';
    }

    if (
      updatedFormData.newPassword &&
      !updatedFormData.newPasswordConfirmation.trim()
    ) {
      errors.newPasswordConfirmation = 'Confirmação de senha é obrigatória';
    } else if (
      updatedFormData.newPassword !== updatedFormData.newPasswordConfirmation
    ) {
      errors.newPasswordConfirmation = 'Senhas não são iguais';
    } else if (updatedError?.newPasswordConfirmation) {
      errors.newPasswordConfirmation = updatedError.newPasswordConfirmation;
    } else {
      errors.newPasswordConfirmation = '';
    }

    setFormPasswordDataError(errors);
  };

  const submitFormEmailData = async () => {
    setLoading(true);

    const data: SendResetCodeUserResetPasswordInputBodyDto = {
      email: formEmailData.email,
    };

    try {
      const sendReset =
        await resetPasswordAPI.userResetPasswordControllerSendResetCode(data);
      notifySuccess(sendReset.data.message);
      setStep(2);
      setOtp('');
      setIsOtpValid(false);
    } catch (error: unknown) {
      //@ts-ignore
      handleErrorForm(error, notifyError, setFormEmailDataError);
    } finally {
      setLoading(false);
    }
  };

  const submitPasswordData = async () => {
    setLoading(true);

    const data: ChangePasswordUserResetPasswordInputBodyDto = {
      email: formEmailData.email,
      newPassword: formPasswordData.newPassword,
      newPasswordConfirmation: formPasswordData.newPasswordConfirmation,
    };

    try {
      const changePassword =
        await resetPasswordAPI.userResetPasswordControllerChangePassword(data);
      if (!changePassword.data.status) {
        setFormPasswordData({ newPassword: '', newPasswordConfirmation: '' });
        notifyError(changePassword.data.message);
        return;
      }

      notifySuccess(changePassword.data.message);
      setIsOtpValid(false);
      setFormEmailData({ email: '' });
      setOtp('');
      router.push('/auth/');
    } catch (error: unknown) {
      //@ts-ignore

      handleErrorForm(
        error,
        notifyError,
        setFormEmailDataError,
        setFormPasswordDataError,
      );
      setFormPasswordData({ newPassword: '', newPasswordConfirmation: '' });
      setStep(1);

      if (formEmailDataError.email) {
        setStep(1);
        setFormPasswordData({ newPassword: '', newPasswordConfirmation: '' });
        return;
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Função assíncrona para verificar o OTP
    const verifyOtp = async () => {
      if (otp.length === 4) {
        setLoading(true);

        try {
          const data = {
            code: otp,
            email: formEmailData.email,
          };

          const verify =
            await resetPasswordAPI.userResetPasswordControllerVerifyResetCode(
              data,
            );
          if (!verify.data.status) {
            setIsOtpValid(false);
            setOtpError(true);
            return;
          }

          setIsOtpValid(true);
          setOtpError(false);
          notifySuccess('Verificação realizada com sucesso');
          setTimeout(() => {
            setStep(3);
          }, 1200);
        } catch (error) {
          setOtp('');
          setIsOtpValid(false);
          setOtpError(true);
        } finally {
          setLoading(false);
        }
      } else if (otp.length === 0) {
        setOtpError(false);
      }
    };

    verifyOtp();
  }, [otp, formEmailData.email]);

  return (
    <MinimalLayout title="Recuperar senha" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="relative min-h-screen">
        <MinimalHeader />
        <div className="flex min-h-screen flex-col items-stretch justify-between">
          <div className="flex flex-grow items-center px-6 py-12 md:px-12">
            <div className="container">
              <div className="columns flex items-center">
                {step === 1 ? (
                  <div className="flex-shrink flex-grow md:p-3">
                    <div className="mx-auto -mt-10 mb-6 max-w-[420px] text-center font-sans">
                      <h1 className="mb-2 text-center font-sans text-3xl font-light leading-tight text-muted-800 dark:text-muted-100">
                        Resetar senha
                      </h1>
                      <p className="text-center text-sm text-muted-500">
                        Digite o código de verificação que você recebeu por
                        email
                      </p>
                    </div>
                    <Card
                      shape="smooth"
                      color="contrast"
                      className="mx-auto max-w-[420px] p-6 md:p-8 lg:p-10"
                    >
                      <div>
                        <Input
                          icon="lucide:mail"
                          color="default"
                          size="lg"
                          placeholder=""
                          label="Email"
                          name="email"
                          value={formEmailData.email}
                          onChange={handleEmailChange}
                          error={formEmailDataError.email}
                        />
                      </div>
                      <div className="relative">
                        <div className="my-4 ">
                          <Button
                            type="button"
                            color="primary"
                            variant="solid"
                            shadow="primary"
                            size="lg"
                            className="w-full"
                            onClick={() => submitFormEmailData()}
                            loading={load === true}
                            disabled={Object.values(formEmailDataError).some(
                              (error) => error !== '',
                            )}
                          >
                            Enviar Código
                          </Button>
                        </div>

                        <div className="text-center">
                          <Link
                            className="text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                            href="/auth/"
                          >
                            Entrar na minha conta
                          </Link>
                        </div>
                      </div>
                    </Card>
                  </div>
                ) : (
                  ''
                )}

                {step === 2 ? (
                  <div className="flex-shrink flex-grow md:p-3">
                    <div className="mx-auto -mt-10 mb-6 max-w-[305px] text-center font-sans">
                      <h1 className="mb-2 text-center font-sans text-3xl font-light leading-tight text-muted-800 dark:text-muted-100">
                        Digite o código
                      </h1>
                      <p className="text-center text-sm text-muted-500">
                        Digite o código que você recebeu no seu email:{' '}
                        {formEmailData.email}
                      </p>
                    </div>
                    <Card
                      shape="smooth"
                      color="contrast"
                      className="mx-auto p-6 md:p-8 lg:max-w-[400px] lg:p-10"
                    >
                      <div className="pt-4 text-center">
                        <p className="mb-8 text-xs leading-snug text-muted-500 dark:text-muted-400">
                          {otpError && !isOtpValid ? (
                            <span className="block text-danger-500">
                              Código incorreto.{' '}
                              <span className="font-bold">Tente novamente</span>
                              .
                            </span>
                          ) : (
                            ''
                          )}
                        </p>
                      </div>
                      <InputOtp
                        value={otp}
                        valueLength={4}
                        shape="curved"
                        onChange={handleOtpChange}
                      />
                      <div className="mt-6">
                        <div className="flex justify-center">
                          <Button
                            type="button"
                            size="lg"
                            shape="curved"
                            color={isOtpValid ? 'success' : 'muted'}
                            loading={load}
                            onClick={() => setStep(3)}
                            className={`w-60 ${
                              isOtpValid
                                ? ''
                                : 'pointer-events-none cursor-not-allowed opacity-80'
                            }`}
                          >
                            {isOtpValid ? (
                              <Icon icon="lucide:check" className="h-4 w-4" />
                            ) : (
                              ''
                            )}
                            <span>Trocar senha</span>
                          </Button>
                        </div>
                        <div className="mt-4 flex flex-col items-center">
                          <p className="mb-1 text-xs text-muted-400">
                            Não recebeu o código?
                          </p>
                          <button
                            type="button"
                            className="font-sans text-xs text-primary-500 underline-offset-4 hover:underline"
                            onClick={() => submitFormEmailData()}
                          >
                            Enviar novamente
                          </button>
                        </div>
                      </div>
                    </Card>
                  </div>
                ) : (
                  ''
                )}

                {step === 3 ? (
                  <div className="flex-shrink flex-grow md:p-3">
                    <div className="mx-auto -mt-10 mb-6 max-w-[420px] text-center font-sans">
                      <h1 className="mb-2 text-center font-sans text-3xl font-light leading-tight text-muted-800 dark:text-muted-100">
                        Confirmação da nova senha
                      </h1>
                      <p className="text-center text-sm text-muted-500">
                        Digite a sua nova senha, para fazer login no clinixpro
                      </p>
                    </div>
                    <Card
                      shape="smooth"
                      color="contrast"
                      className="mx-auto max-w-[420px] p-6 md:p-8 lg:p-10"
                    >
                      <form className="space-y-3">
                        <div>
                          <div className="col-span-12 mb-5 md:col-span-6">
                            <Input
                              type="password"
                              icon="lucide:lock"
                              color="default"
                              placeholder=""
                              label="Senha"
                              name="newPassword"
                              value={formPasswordData.newPassword}
                              onChange={handlePasswordChange}
                              error={formPasswordDataError.newPassword}
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              type="password"
                              icon="lucide:lock"
                              color="default"
                              placeholder=""
                              label="Confirmar senha"
                              name="newPasswordConfirmation"
                              value={formPasswordData.newPasswordConfirmation}
                              onChange={handlePasswordChange}
                              error={
                                formPasswordDataError.newPasswordConfirmation
                              }
                            />
                          </div>
                        </div>
                        <div className="relative">
                          <div className="my-4 ">
                            <Button
                              type="button"
                              color="primary"
                              variant="solid"
                              shadow="primary"
                              size="lg"
                              className="w-full"
                              onClick={() => submitPasswordData()}
                              loading={load === true}
                              disabled={Object.values(
                                formPasswordDataError,
                              ).some((error) => error !== '')}
                            >
                              Enviar Código
                            </Button>
                          </div>

                          <div className="text-center">
                            <Link
                              className="text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                              href="/auth/"
                            >
                              Entrar na minha conta
                            </Link>
                          </div>
                        </div>
                      </form>
                    </Card>
                  </div>
                ) : (
                  ''
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
