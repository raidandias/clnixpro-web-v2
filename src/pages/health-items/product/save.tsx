import { useRouter } from 'next/router';
import { Toaster } from 'react-hot-toast';
import React, { useEffect, useState } from 'react';

import Layout from '@/layouts/Default';
import 'react-loading-skeleton/dist/skeleton.css'
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import ItemProductForm from '@/modules/health/item-catalog-product/components/form/item-catalog-product.form';

const HealthItemProductSave = () => {
  const router = useRouter();
  const { id } = router.query;
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);

  const initialFormHealthItemProductData = {
    id: null as string | null,
    name: '',
    description: '',
    category: 'PRODUCT',
    title: '',
    price: '',
    costPrice: '',
    manufacturer: '',
    expiryAt: ''
  };

  const [formHealthItemProductData, setFormHealthItemProductData] = useState(
    initialFormHealthItemProductData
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
    // router.push('/health-items/product');
  };

  return (
    <Layout title={id && formHealthItemProductData.name ? formHealthItemProductData.name : 'Novo Produto'} color="muted">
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
              {id && formHealthItemProductData.name ? formHealthItemProductData.name : 'Novo Produto'}
            </h2>
          </div>
          <div>
            <ButtonLink href="/health-items/product/home" color="muted">
              Gerenciar Produtos
            </ButtonLink>
          </div>
        </div>

        <ItemProductForm
          id={id as string}
          // onSuccess={handleSuccess}
          onDataReceived={(data) => {
            setFormHealthItemProductData(data);
          }}
        />
      </main>
    </Layout>
  );
};

export default HealthItemProductSave;