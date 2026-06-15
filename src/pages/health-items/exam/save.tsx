import { useRouter } from 'next/router';
import { Toaster } from 'react-hot-toast';
import React, { useEffect, useState } from 'react';

import Layout from '@/layouts/Default';
import 'react-loading-skeleton/dist/skeleton.css'
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import ItemCatalogExamForm from '@/modules/health/item-catalog-exam/components/form/item-catalog-exam.form';

const HealthExamExamSave = () => {
  const router = useRouter();
  const { id, openModal } = router.query;
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);

  const initialFormHealthExamExamData = {
    id: null as string | null,
    name: '',
    category: 'EXAM',
  };

  const [formHealthExamExamData, setFormHealthExamExamData] = useState(
    initialFormHealthExamExamData
  );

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

  const handleSuccess = () => {
    // router.push('/health-items/exam');
  };

  return (
    <Layout title={id && formHealthExamExamData.name ? formHealthExamExamData.name : 'Novo Exame'} color="muted">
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
              {id && formHealthExamExamData.name ? formHealthExamExamData.name : 'Novo Exame'}
            </h2>
          </div>
          <div>
            <ButtonLink href="/health-items/exam/home" color="muted">
              Gerenciar Exames
            </ButtonLink>
          </div>
        </div>

        <ItemCatalogExamForm
          id={id as string}
          onSuccess={handleSuccess}
          onDataReceived={(data) => {
            setFormHealthExamExamData(data);
          }}
          defaultValues={{
            isModalOpen: openModal === 'true'
          }}
        />
      </main>
    </Layout>
  );
};

export default HealthExamExamSave;