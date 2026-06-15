import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

import MinimalLayout from '@/layouts/Minimal';
import Button from '@/components/elements/base/button/Button';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';
import Input from '@/components/elements/form/input/Input';
import LogoText from '@/components/vector/LogoText';
import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';

export default function LoginV2() {
  return (
    <MinimalLayout title="Login" color="muted">
      <main className="relative min-h-screen">
        <div className="flex min-h-screen bg-white dark:bg-muted-950">
          <div className="relative flex w-full flex-1 grow flex-col justify-center px-4 py-12 sm:px-6 lg:max-w-xl lg:flex-none lg:px-20">
            <div className="absolute inset-x-0 top-6 mx-auto w-full max-w-md px-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Link href="/">
                    <LogoText className="h-6 text-primary-500" />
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
                  Sign in to account
                </h2>
                <p className="max-w mt-2 space-x-2 text-sm leading-5 text-muted-600 dark:text-muted-400">
                  <span>Don&lsquo;t have an account?</span>
                  <Link
                    href="/auth-signup"
                    className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                  >
                    Sign Up
                  </Link>
                </p>
              </div>

              <div className="mt-8">
                <div className="mt-6">
                  <form action="#" method="POST" className="space-y-6">
                    <div className="space-y-4">
                      <Input
                        icon="lucide:mail"
                        label="Email address"
                        placeholder="ex: johndoe@gmail.com"
                      />

                      <Input
                        type="password"
                        icon="lucide:lock"
                        label="Password"
                        placeholder=""
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <Checkbox
                          id="remember-me"
                          label="Remember me"
                          shape="full"
                          color="primary"
                        />
                      </div>

                      <div className="text-sm leading-5">
                        <Link
                          href="/auth-forgot"
                          className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                        >
                          Forgot your password?
                        </Link>
                      </div>
                    </div>

                    <div className="mt-6">
                      <span className="block w-full rounded-md shadow-sm">
                        <Button
                          type="submit"
                          color="primary"
                          className="w-full"
                        >
                          Sign in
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
              width={800}
              height={600}
            />
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
