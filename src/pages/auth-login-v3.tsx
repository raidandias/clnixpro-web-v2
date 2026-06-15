import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import MinimalLayout from '@/layouts/Minimal';
import Button from '@/components/elements/base/button/Button';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';
import Input from '@/components/elements/form/input/Input';
import LogoText from '@/components/vector/LogoText';
import ThemeSwitcher from '@/components/widgets/ThemeSwitcher';

export default function LoginV3() {
  return (
    <MinimalLayout title="Login" color="muted">
      <main className="relative min-h-screen">
        <div className="flex h-screen flex-col items-center bg-white dark:bg-muted-950 md:flex-row">
          <div className="hidden h-screen w-full bg-indigo-600 md:w-1/2 lg:block xl:w-2/3">
            <Image
              src="/img/ui/15.png"
              alt=""
              className="h-full w-full object-cover"
              width={800}
              height={600}
            />
          </div>

          <div className="relative flex h-screen w-full items-center justify-center bg-white px-6 dark:bg-muted-950 md:mx-auto md:w-1/2 md:max-w-md lg:max-w-full lg:px-16 xl:w-1/3 xl:px-12">
            <div className="absolute inset-x-0 top-6 mx-auto w-full max-w-sm px-4">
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
            <div className="mx-auto w-full max-w-sm px-4">
              <h1 className="mt-12 font-sans text-2xl font-light leading-9 text-muted-800 dark:text-muted-100">
                Log in to your account
              </h1>

              <form className="mt-6" action="#" method="POST">
                <div className="space-y-4">
                  <Input
                    icon="lucide:mail"
                    label="Email address"
                    color="muted"
                    placeholder="ex: johndoe@gmail.com"
                  />

                  <Input
                    type="password"
                    icon="lucide:lock"
                    label="Password"
                    color="muted"
                    placeholder=""
                  />
                </div>

                <div className="mt-6 flex items-center justify-between">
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
                  <Button
                    type="submit"
                    color="primary"
                    size="lg"
                    className="w-full"
                  >
                    Sign in
                  </Button>
                </div>
              </form>

              <hr className="my-6 w-full border-muted-300 dark:border-muted-800" />

              <div>
                <Button type="submit" size="lg" className="w-full">
                  <Icon icon="logos:google-icon" className="me-1 h-4 w-4" />
                  <span>Sign in with Google</span>
                </Button>
              </div>

              <p className="mt-8 space-x-2 font-sans text-sm leading-5 text-muted-600 dark:text-muted-400">
                <span>Need an account?</span>
                <a
                  href="#"
                  className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                >
                  Create an account
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
