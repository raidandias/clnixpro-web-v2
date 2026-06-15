import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Minimal';
import MinimalHeader from '@/components/widgets/MinimalHeader';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import InputOtp from '@/components/elements/form/input-otp/InputOtp';

const OtpForm = () => {
  const [otp, setOtp] = useState('');
  const [isOtpValid, setIsOtpValid] = useState<boolean | null>(null);
  const [otpError, setOtpError] = useState<boolean>(false);
  const [loading, setLoading] = useState(false);
  const onChange = (value: string) => setOtp(value);
  useEffect(() => {
    if (otp.length === 4 && otp === '1234') {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setOtpError(false);
        setIsOtpValid(true);
      }, 1200);
    } else if (otp.length === 4 && otp !== '1234') {
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
        setIsOtpValid(false);
        setOtpError(true);
      }, 1200);
    } else if (otp.length === 0 && otp !== '1234') {
      setOtpError(false);
    }
  }, [otp]);
  return (
    <Layout title="One Time Password" color="muted">
      <main className="relative min-h-screen">
        <MinimalHeader />
        <div className="mx-auto max-w-3xl flex-col items-center px-4 pt-36">
          <Card
            color="contrast"
            shape="curved"
            className="mx-auto w-full max-w-md p-6 md:p-8"
          >
            <div className="pt-4 text-center">
              <p className="mb-1 text-2xl font-normal leading-normal text-muted-800 dark:text-muted-100">
                Enter Pin
              </p>
              <p className="mb-2 text-base font-normal leading-normal text-muted-500 dark:text-muted-400">
                Enter the pin code we&lsquo;ve just sent you
              </p>
              <p className="mb-8 text-xs leading-snug text-muted-500 dark:text-muted-400">
                {otpError && !isOtpValid ? (
                  <span className="block text-danger-500">
                    Incorrect pin code. Try{' '}
                    <span className="font-bold">1234</span>.
                  </span>
                ) : (
                  <span className="block">
                    <span className="font-bold">1234</span> is the demo PIN.
                  </span>
                )}
              </p>
            </div>
            <InputOtp
              value={otp}
              valueLength={4}
              shape="curved"
              onChange={onChange}
            />
            <div className="mt-6">
              <div className="flex justify-center">
                <ButtonLink
                  href="/dashboard-finance"
                  size="lg"
                  shape="curved"
                  color={isOtpValid ? 'success' : 'muted'}
                  loading={loading}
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
                  <span>Take me to Dashboard</span>
                </ButtonLink>
              </div>
              <div className="mt-4 flex flex-col items-center">
                <p className="mb-1 text-xs text-muted-400">
                  Didn&lsquo;t receive the code?
                </p>
                <button
                  type="button"
                  className="font-sans text-xs text-primary-500 underline-offset-4 hover:underline"
                >
                  Send it again
                </button>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </Layout>
  );
};

export default OtpForm;
