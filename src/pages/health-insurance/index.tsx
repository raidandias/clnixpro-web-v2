import React, { useCallback, useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { Toaster } from 'react-hot-toast';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import Modal from '@/components/elements/base/modal/Modal';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';

import { fileAPI, healthInsurenceAPI } from '@/sdk/api';
import type { FindOneHealthInsuranceOutputDto } from '@/sdk/health-insurances';
import { normalizeUrl } from '@/utils/normalizeUrl';
import HealthInsuranceList from '@/components/pages/health-insurance/HealthInsuranceList';
import HealthInsuranceForm from '@/components/pages/health-insurance/HealthInsuranceForm';

const PLACEHOLDER_LOGO = '/img/avatars/placeholder-file.png';

const HealthInsuranceListPage = () => {
  const [dados, setDados] = useState<FindOneHealthInsuranceOutputDto[]>([]);
  const [isLoadingPage, setIsLoadingPage] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  const searchFile = async (path: string) => {
    const file = await fileAPI.fileControllerFindOne(path, {
      responseType: 'blob',
    });

    return file.data as Blob;
  };

  const generateURL = async (data: Blob): Promise<string> => {
    const urlLocal = URL.createObjectURL(data as Blob) as string;
    return normalizeUrl(urlLocal);
  };

  const healthInsuranceFindAll = useCallback(async () => {
    setIsLoadingPage(true);
    setIsError(false);
    try {
      const healthInsurance =
        await healthInsurenceAPI.healthInsuranceControllerFindAll('1', '10');

      const response = healthInsurance.data.data;

      if (response && Array.isArray(response)) {
        const updatedResponse = await Promise.all(
          response.map(async (item) => {
            if (item.pathLogo) {
              try {
                const imageBlob = await searchFile(item.pathLogo);
                item.pathLogo = await generateURL(imageBlob);
              } catch (error) {
                item.pathLogo = PLACEHOLDER_LOGO;
              }
            } else {
              item.pathLogo = PLACEHOLDER_LOGO;
            }
            return item;
          }),
        );
        setDados(updatedResponse);
      } else {
        setDados([]);
      }
    } catch (error) {
      console.error('Erro ao buscar dados:', error);
      setIsError(true);
    } finally {
      setIsLoadingPage(false);
    }
  }, []);

  useEffect(() => {
    healthInsuranceFindAll();
  }, [healthInsuranceFindAll]);

  const handleOpenCreate = () => {
    setSelectedId(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (id: string) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedId(undefined);
  };

  const handleSuccess = () => {
    handleCloseModal();
    healthInsuranceFindAll();
  };

  const renderContent = () => {
    if (isLoadingPage) {
      return <TableSkeleton rows={6} cols={5} />;
    }

    if (isError) {
      return (
        <ErrorState
          title="Erro ao carregar convênios"
          description="Não foi possível carregar a lista de convênios. Tente novamente."
          onRetry={healthInsuranceFindAll}
        />
      );
    }

    if (!dados.length) {
      return (
        <EmptyState
          icon="lucide:shield-plus"
          title="Nenhum convênio cadastrado"
          description="Cadastre o primeiro convênio para começar a gerenciar seus parceiros de saúde."
          actionLabel="Novo Convênio"
          onAction={handleOpenCreate}
        />
      );
    }

    return (
      <Card shape="smooth" color="contrast" className="p-2">
        <HealthInsuranceList datas={dados} onEdit={handleOpenEdit} />
      </Card>
    );
  };

  return (
    <Layout title="Todos os Convênios" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main id="health-insurance-list-wrapper">
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Todos os Convênios
            </h2>
          </div>
          <div className="w-full md:w-auto">
            <Button
              type="button"
              color="primary"
              shape="smooth"
              className="flex w-full items-center justify-center gap-2 md:w-auto"
              onClick={handleOpenCreate}
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Convênio</span>
            </Button>
          </div>
        </div>

        {renderContent()}
      </main>

      <Modal open={isModalOpen} size="2xl" onBackdropClick={handleCloseModal}>
        <Card shape="smooth" className="max-h-[85vh] overflow-y-auto">
          <div className="flex items-center justify-between border-b border-muted-200 px-6 py-4 dark:border-muted-700">
            <div>
              <h3 className="font-sans text-lg font-medium text-muted-900 dark:text-white">
                {selectedId ? 'Editar Convênio' : 'Novo Convênio'}
              </h3>
              <p className="font-sans text-sm text-muted-400">
                {selectedId
                  ? 'Atualize as informações do convênio.'
                  : 'Preencha as informações para cadastrar um novo convênio.'}
              </p>
            </div>
            <IconButton
              type="button"
              size="sm"
              shape="full"
              onClick={handleCloseModal}
            >
              <Icon icon="lucide:x" className="h-4 w-4" />
            </IconButton>
          </div>

          <div className="px-6 py-5">
            {isModalOpen && (
              <HealthInsuranceForm
                key={selectedId ?? 'new'}
                id={selectedId}
                onSuccess={handleSuccess}
                onClose={handleCloseModal}
              />
            )}
          </div>
        </Card>
      </Modal>
    </Layout>
  );
};

export default HealthInsuranceListPage;
