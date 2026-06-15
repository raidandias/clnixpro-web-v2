import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';

import MinimalLayout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

export default function Signup() {
  return (
    <MinimalLayout title="Signup" color="muted">
      <main className="relative min-h-screen">
        <MinimalHeader />
        <div className="flex min-h-screen flex-col items-stretch justify-between">
          <div className="flex grow items-center justify-center px-6 py-12 md:px-12">
            <div className="relative">
              <div className="mx-auto flex max-w-7xl items-center">
                <div className="flex-shrink flex-grow md:p-3 lg:ms-[8.4%] lg:w-[41.6%]">
                  <div className="mx-auto mb-6 max-w-md lg:max-w-2xl ltablet:max-w-md">
                    <h1 className="mb-2 text-center font-sans text-4xl font-normal leading-tight text-muted-800 dark:text-muted-100 lg:text-start">
                      Sign Up
                    </h1>
                    <p className="text-center text-muted-500 lg:text-start">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Verum hoc idem saepe faciamus.
                    </p>
                  </div>

                  <Card
                    shape="smooth"
                    color="contrast"
                    className="mx-auto max-w-2xl p-6 md:p-8 lg:p-10 ltablet:p-10"
                  >
                    <form className="space-y-3">
                      <div>
                        <Input
                          icon="lucide:mail"
                          color="default"
                          placeholder="Ex: johndoe@gmail.com"
                          label="Email Address"
                        />
                      </div>
                      <div>
                        <Input
                          type="password"
                          icon="lucide:lock"
                          color="default"
                          placeholder="Enter your password"
                          label="Password"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 py-2">
                          <ToggleSwitch
                            color="primary"
                            label="I agree to the Terms Of Service"
                            className="relative top-0.5 scale-90"
                          />
                        </div>
                      </div>
                      <div className="relative">
                        <div className="my-4">
                          <Button
                            color="primary"
                            variant="solid"
                            shadow="primary"
                            size="lg"
                            className="w-full"
                          >
                            Sign Up
                          </Button>
                        </div>

                        <div className="text-center font-sans">
                          <Link
                            href="/auth-login"
                            className="text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                          >
                            I already have an account
                          </Link>
                        </div>
                      </div>
                    </form>
                  </Card>
                </div>

                <div className="hidden lg:block lg:w-1/2">
                  <Image
                    className="mx-auto block max-w-[420px] dark:hidden"
                    src="/img/illustrations/signup.svg"
                    width={420}
                    height={557}
                    alt="Signup Illustration"
                  />
                  <Image
                    className="mx-auto hidden max-w-[420px] dark:block"
                    src="/img/illustrations/signup-dark.svg"
                    width={420}
                    height={557}
                    alt="Signup Illustration"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </MinimalLayout>
  );
}
