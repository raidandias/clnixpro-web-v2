import { useRouter } from 'next/router';
import { Toaster } from 'react-hot-toast';
import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import 'react-loading-skeleton/dist/skeleton.css';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import PatientForm from '@/modules/health-patient/components/form/patient-form';
import { FormSkeleton, ErrorState } from '@/components/elements/base/skeleton';

const HealthPatientSave = () => {
  const router = useRouter();
  const { id } = router.query;
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(false);
  const [loadError, setLoadError] = useState<boolean>(false);

  const initialFormData = {
    id: null as string | null,
    name: '',
    email: '',
  };

  const [formData, setFormData] = useState(initialFormData);

  // Em modo de edição os dados são carregados de forma assíncrona pelo
  // PatientForm; exibimos o skeleton até o callback `onDataReceived` retornar.
  // Caso a requisição falhe (o form apenas dispara um toast), liberamos o
  // skeleton via fallback para não travar a tela.
  useEffect(() => {
    if (!id) {
      setIsLoadingPage(false);
      setLoadError(false);
      return;
    }

    setIsLoadingPage(true);
    setLoadError(false);

    const fallback = setTimeout(() => {
      setIsLoadingPage(false);
    }, 8000);

    return () => clearTimeout(fallback);
  }, [id]);

  const handleSuccess = () => {
    router.push('/health-patient/home');
  };

  const pageTitle = id && formData.name ? formData.name : 'Novo Paciente';

  return (
    <Layout title={pageTitle} color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-[1.125] text-muted-800 dark:text-muted-100">
              {pageTitle}
            </h2>
            <p className="font-sans text-sm text-muted-400">
              {id
                ? 'Visualize as informações do paciente.'
                : 'Cadastre um novo paciente vinculando um usuário existente.'}
            </p>
          </div>
          <div>
            <ButtonLink
              href="/health-patient/home"
              color="muted"
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:list" className="h-4 w-4" />
              <span>Gerenciar Pacientes</span>
            </ButtonLink>
          </div>
        </div>

        {/* Estado de erro ao carregar os dados de edição */}
        {loadError && (
          <ErrorState
            title="Erro ao carregar paciente"
            description="Não foi possível obter os dados deste paciente. Tente novamente."
            onRetry={() => router.reload()}
          />
        )}

        {/* Skeleton enquanto os dados de edição são carregados */}
        {!loadError && isLoadingPage && <FormSkeleton fields={2} />}

        {/* Formulário (mantido montado para disparar o carregamento dos dados) */}
        {!loadError && (
          <div className={isLoadingPage ? 'hidden' : ''}>
            <PatientForm
              id={id as string}
              onSuccess={handleSuccess}
              onDataReceived={(data) => {
                setFormData({
                  id: data.id,
                  name: data.user?.name ?? '',
                  email: data.user?.email ?? '',
                });
                setIsLoadingPage(false);
              }}
            />
          </div>
        )}
      </main>
    </Layout>
  );
};

export default HealthPatientSave;
