import Head from 'next/head';
import Link from 'next/link';

import MinimalLayout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

export default function Login() {
  return (
    <MinimalLayout title="Login" color="muted">
      <main className="relative min-h-screen">
        <MinimalHeader />

        <div className="flex min-h-screen flex-col items-stretch justify-between">
          <div className="flex flex-grow items-center px-6 py-12 md:px-12">
            <div className="container">
              <div className="columns flex items-center">
                <div className="flex-shrink flex-grow md:p-3">
                  <div className="mx-auto mb-6 max-w-[420px] text-center font-sans">
                    <h1 className="mb-2 text-center font-sans text-3xl font-light leading-tight text-muted-800 dark:text-muted-100">
                      Sign in to account
                    </h1>
                  </div>

                  <Card
                    shape="smooth"
                    color="contrast"
                    className="mx-auto max-w-[420px] p-6 md:p-8 lg:p-10"
                  >
                    <form className="space-y-3">
                      <div>
                        <Input
                          icon="lucide:mail"
                          color="default"
                          size="lg"
                          placeholder="Ex: johndoe@gmail.com"
                          label="Email Address"
                        />
                      </div>
                      <div>
                        <Input
                          type="password"
                          icon="lucide:lock"
                          color="default"
                          size="lg"
                          placeholder="Enter your password"
                          label="Password"
                        />
                      </div>
                      <div className="mb-3">
                        <div className="flex items-center gap-2 py-2">
                          <ToggleSwitch
                            color="primary"
                            label="Remember me"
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
                            className="!h-12 w-full"
                          >
                            Login
                          </Button>
                        </div>

                        <div className="text-center">
                          <Link
                            className="text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                            href="/auth-forgot"
                          >
                            Forgot Password?
                          </Link>
                        </div>
                      </div>
                    </form>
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
