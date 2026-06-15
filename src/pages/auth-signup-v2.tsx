import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

import MinimalLayout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Checkbox from '@/components/elements/form/checkbox/Checkbox';
import Input from '@/components/elements/form/input/Input';

export default function Signupv2() {
  return (
    <MinimalLayout title="Signup" color="muted">
      <main className="relative min-h-screen">
        <MinimalHeader />
        <div className="flex min-h-screen flex-col items-stretch justify-between">
          <div className="flex grow items-center justify-center px-6 py-12 md:px-12">
            <div className="relative mx-auto w-full max-w-7xl px-0 lg:px-8">
              <div className="w-full">
                <div className="mx-auto mt-12 flex w-full max-w-lg justify-center md:px-6 lg:mx-0 lg:max-w-full">
                  <Card
                    color="contrast"
                    shadow="flat"
                    className="flex w-full overflow-hidden"
                  >
                    <div className="relative hidden h-auto w-full border-e border-muted-200 bg-muted-100 bg-cover dark:border-muted-800 lg:block lg:w-1/2">
                      <Image
                        className="absolute inset-0 h-full w-full object-cover"
                        src="/img/ui/13.png"
                        alt=""
                        width={800}
                        height={600}
                      />
                    </div>

                    <div className="mx-auto w-full max-w-lg rounded-lg p-5 font-sans lg:mx-0 lg:w-1/2 lg:max-w-full lg:rounded-s-none">
                      <h3 className="py-4 text-center text-2xl text-muted-800 dark:text-muted-100">
                        Create an Account
                      </h3>
                      <form className="mx-auto mb-4 w-full max-w-md rounded px-3 pt-6 md:px-8 md:pb-8">
                        <div className="grid grid-cols-12 gap-4">
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              icon="lucide:user"
                              color="default"
                              placeholder="Ex: John"
                              label="First Name"
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              icon="lucide:user"
                              color="default"
                              placeholder="Ex: Doe"
                              label="Last Name"
                            />
                          </div>
                          <div className="col-span-12">
                            <Input
                              icon="lucide:mail"
                              label="Email address"
                              placeholder="ex: johndoe@gmail.com"
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              type="password"
                              icon="lucide:lock"
                              color="default"
                              placeholder=""
                              label="Password"
                            />
                          </div>
                          <div className="col-span-12 md:col-span-6">
                            <Input
                              type="password"
                              icon="lucide:lock"
                              color="default"
                              placeholder=""
                              label="Confirm Password"
                            />
                          </div>
                        </div>

                        <div className="my-6 flex flex-col justify-between space-y-6 md:flex-row md:items-center md:space-y-0">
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
                            Create Account
                          </Button>
                        </div>
                        <hr className="my-6 border-t border-muted-200 dark:border-muted-800" />
                        <div className="text-center">
                          <p className="mt-8 space-x-2 font-sans text-sm leading-5 text-muted-600 dark:text-muted-400">
                            <span>Have an account?</span>
                            <Link
                              href="/auth-login"
                              className="font-medium text-primary-600 underline-offset-4 transition duration-150 ease-in-out hover:text-primary-500 hover:underline focus:underline focus:outline-none"
                            >
                              Sign In
                            </Link>
                          </p>
                        </div>
                      </form>
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
