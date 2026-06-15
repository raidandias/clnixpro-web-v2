import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

import MinimalLayout from '@/layouts/Minimal';
import Button from '@/components/elements/base/button/Button';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';
import Input from '@/components/elements/form/input/Input';
import LogoText from '@/components/vector/LogoText';
import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';
import { validateEmail } from '@/utils/validateEmail';
import type { LoginAuthInputBodyDto } from '@/sdk/auth';
import { authAPI } from '@/sdk/api';
import { setCookie } from '@/utils/cookieManager';
import { notifyError, notifySuccess } from '@/utils/notify';
import { Toaster } from 'react-hot-toast';
import { useRouter } from 'next/router';
import { handleErrorForm } from '@/utils/handlerErrorForm';

export default function LoginV2() {
  const [load, setLoading] = useState(false);
  const router = useRouter();
  const timeout = 1000;

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [formLoginDataError, setFormLoginDataError] = useState({
    email: '',
    password: '',
    button: 'disabled',
  });

  const handleChange = (e: any) => {
    e.preventDefault();

    const { name, value } = e.target;

    const updatedFormData = {
      ...formData,
      [name]: name === 'email' ? value.toLowerCase() : value,
    };
    setFormData(updatedFormData);

    handleFormLoginDataError(updatedFormData);
  };

  const handleFormLoginDataError = (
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

    if (!updatedFormData.password.trim()) {
      errors.password = 'Senha é obrigatória';
    } else if (updatedError?.password) {
      errors.password = updatedError.password;
    } else {
      errors.password = '';
    }

    setFormLoginDataError(errors);
  };

  const submitFormData = async () => {
    setLoading(true);

    const data: LoginAuthInputBodyDto = {
      email: formData.email,
      password: formData.password,
    };

    try {
      const signup = await authAPI.authControllerLogin(data);
      setCookie('token', signup.data.access_token);
      setCookie('refresh', signup.data.refresh_token);
      notifySuccess('Login realizado com sucesso');

      setTimeout(() => {
        router.push('/dashboard-finance');
      }, timeout);
    } catch (error: unknown) {
      //@ts-ignore
      handleErrorForm(error, notifyError, setFormLoginDataError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <MinimalLayout title="Login" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="relative min-h-screen">
        <div className="flex min-h-screen bg-white dark:bg-muted-950">
          <div className="relative flex w-full flex-1 grow flex-col justify-center px-4 py-12 sm:px-6 lg:max-w-xl lg:flex-none lg:px-20">
            <div className="absolute inset-x-0 top-6 mx-auto w-full max-w-md px-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Link href="/">
                    <LogoText className="h-12 text-primary-500" />
                  </Link>
                </div>
                <div className="flex items-center justify-end">
                  <ThemeSwitcher />
                </div>
              </div>
            </div>
            <div className="mx-auto w-full max-w-md px-8">
              <div>
                <h2 className="mt-6 font-sans text-3xl font-light leading-9 text-muted-800 dark:text-muted-100">
                  Faça login na sua conta
                </h2>
                <p className="max-w mt-2 space-x-2 text-sm leading-5 text-muted-600 dark:text-muted-400">
                  <span>Não tem uma conta?</span>
                  <Link
                    href="/auth/signup"
                    className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                  >
                    Criar conta
                  </Link>
                </p>
              </div>

              <div className="mt-8">
                <div className="mt-6">
                  <form action="#" method="POST" className="space-y-6">
                    <div className="space-y-4">
                      <Input
                        icon="lucide:mail"
                        label="Email"
                        placeholder=""
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        error={formLoginDataError.email}
                      />

                      <Input
                        type="password"
                        icon="lucide:lock"
                        label="Senha"
                        placeholder=""
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        error={formLoginDataError.password}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Checkbox
                          id="remember-me"
                          label="Lembrar-me"
                          shape="full"
                          color="primary"
                        />
                      </div>

                      <div className="text-sm leading-5">
                        <Link
                          href="/auth/forgot"
                          className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                        >
                          Esqueceu sua senha?
                        </Link>
                      </div>
                    </div>

                    <div className="mt-6">
                      <span className="block w-full rounded-md shadow-sm">
                        <Button
                          type="button"
                          color="primary"
                          className="w-full"
                          onClick={() => submitFormData()}
                          loading={load === true}
                          disabled={Object.values(formLoginDataError).some(
                            (error) => error !== '',
                          )}
                        >
                          Entrar
                        </Button>
                      </span>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <div className="relative hidden w-0 flex-1 bg-white dark:bg-muted-900 lg:block">
            <Image
              className="absolute inset-0 h-full w-full object-cover"
              src="/img/ui/5.png"
              alt=""
              width={828}
              height={621}
              quality={100}
            />
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
