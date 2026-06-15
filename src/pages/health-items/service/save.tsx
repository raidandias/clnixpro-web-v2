import { useRouter } from 'next/router';
import { Toaster } from 'react-hot-toast';
import React, { useEffect, useState } from 'react';

import Layout from '@/layouts/Default';
import 'react-loading-skeleton/dist/skeleton.css'
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import ItemCatalogExamForm from '@/modules/health/item-catalog-exam/components/form/item-catalog-exam.form';
import ItemCatalogServiceForm from '@/modules/health/item-catalog-service/components/form/item-catalog-service.form';

const HealthItemExamSave = () => {
  const router = useRouter();
  const { id, openModal } = router.query;
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);

  const initialFormHealthItemExamData = {
    id: null as string | null,
    name: '',
    category: 'EXAM',
  };

  const [formHealthItemExamData, setFormHealthItemExamData] = useState(
    initialFormHealthItemExamData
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
    <Layout title={id && formHealthItemExamData.name ? formHealthItemExamData.name : 'Novo Procedimento'} color="muted">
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
              {id && formHealthItemExamData.name ? formHealthItemExamData.name : 'Novo Procedimento'}
            </h2>
          </div>
          <div>
            <ButtonLink href="/health-items/service/home" color="muted">
              Gerenciar Procedimentos
            </ButtonLink>
          </div>
        </div>

        <ItemCatalogServiceForm
          id={id as string}
          onSuccess={handleSuccess}
          onDataReceived={(data) => {
            setFormHealthItemExamData(data);
          }}
          defaultValues={{
            isModalOpen: openModal === 'true'
          }}
        />
      </main>
    </Layout>
  );
};

export default HealthItemExamSave;