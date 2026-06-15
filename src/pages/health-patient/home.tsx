import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';

import Button from '@/components/elements/base/button/Button';
import Modal from '@/components/elements/base/modal/Modal';
import Layout from '@/layouts/Default';
import PatientForm from '@/modules/health-patient/components/form/patient-form';
import PatientList from '@/modules/health-patient/components/list/patient-list';
import { usePatient } from '@/modules/health-patient/use-patient.hook';
import type { PageInfo } from '@/sdk/health-patient';

const HealthPatientListPage = () => {
  const { patients, loading, error, findAll } = usePatient();

  const initialPageInfo: PageInfo = {
    nextPage: { page: 0, url: null },
    prevPage: { page: 0, url: null },
    totalPages: 0,
    perPage: 20,
    remainingPages: 0,
    totalItems: 0,
    page: 1,
  };

  const [pagination, setPagination] = useState<PageInfo>(initialPageInfo);
  const [perPage] = useState(20);
  const [page, setPage] = useState(1);

  // Controle do modal (criação / visualização).
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  useEffect(() => {
    loadPatients();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perPage, page]);

  const loadPatients = async () => {
    const params = {
      page: page.toString(),
      perPage: perPage.toString(),
    };

    try {
      const result = await findAll(params);
      if (result?.pageInfo) {
        setPagination(result.pageInfo);
      }
    } catch {
      // erro tratado via estado `error` do hook
    }
  };

  const handleOpenCreate = () => {
    setSelectedId(undefined);
    setIsModalOpen(true);
  };

  const handleOpenView = (id: string) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedId(undefined);
  };

  const handleSuccess = async () => {
    handleCloseModal();
    await loadPatients();
  };

  const changePage = (target: string | number) => {
    if (Number(target) >= 1 && Number(target) <= pagination?.totalPages) {
      setPage(Number(target));
    }
  };

  const getVisiblePages = (currentPage: number, totalPages: number) => {
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage === 1) {
      return [1, 2, 3];
    }
    if (currentPage === totalPages) {
      return [totalPages - 2, totalPages - 1, totalPages];
    }
    return [currentPage - 1, currentPage, currentPage + 1];
  };

  const visiblePages = getVisiblePages(
    Number(page),
    Number(pagination.totalPages),
  );

  const list = patients?.data ?? [];
  const hasData = !loading && !error && list.length > 0;

  return (
    <Layout title="Todos os Pacientes" color="muted">
      <main id="patients-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Todos os Pacientes
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Gerencie os pacientes cadastrados na sua clínica.
            </p>
          </div>
          <div className="flex w-full items-center justify-end md:w-auto">
            <Button
              type="button"
              color="primary"
              onClick={handleOpenCreate}
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Paciente</span>
            </Button>
          </div>
        </div>

        {/* Lista (gerencia loading / erro / vazio internamente) */}
        <PatientList
          patients={list}
          loading={loading}
          error={!!error}
          onRetry={loadPatients}
          onView={handleOpenView}
          onCreate={handleOpenCreate}
        />

        {/* Paginação */}
        {hasData && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-muted-200 bg-white px-4 py-3 dark:border-muted-800 dark:bg-muted-950 sm:px-6">
            <div className="flex flex-1 justify-between sm:hidden">
              <button
                onClick={() => changePage(page - 1)}
                disabled={page === 1}
                className="relative inline-flex items-center rounded-md border border-muted-200 bg-white px-4 py-2 text-sm font-medium text-muted-700 hover:bg-muted-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-200 dark:hover:bg-muted-900"
              >
                Anterior
              </button>
              <button
                onClick={() => changePage(page + 1)}
                disabled={page === pagination.totalPages}
                className="relative ml-3 inline-flex items-center rounded-md border border-muted-200 bg-white px-4 py-2 text-sm font-medium text-muted-700 hover:bg-muted-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-200 dark:hover:bg-muted-900"
              >
                Próximo
              </button>
            </div>
            <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-muted-500 dark:text-muted-400">
                  Mostrando{' '}
                  <span className="font-medium text-muted-800 dark:text-muted-100">
                    {pagination.totalItems === 0 ? 0 : (page - 1) * perPage + 1}
                  </span>{' '}
                  até{' '}
                  <span className="font-medium text-muted-800 dark:text-muted-100">
                    {Math.min(page * perPage, pagination.totalItems)}
                  </span>{' '}
                  de{' '}
                  <span className="font-medium text-muted-800 dark:text-muted-100">
                    {pagination.totalItems}
                  </span>{' '}
                  resultados
                </p>
              </div>
              <div>
                <nav
                  className="isolate inline-flex -space-x-px rounded-md shadow-sm"
                  aria-label="Pagination"
                >
                  <button
                    onClick={() => changePage(page - 1)}
                    disabled={page === 1}
                    className="relative inline-flex items-center rounded-l-md border border-muted-200 bg-white px-2 py-2 text-sm font-medium text-muted-500 hover:bg-muted-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 dark:hover:bg-muted-900"
                  >
                    <span className="sr-only">Anterior</span>
                    <Icon icon="lucide:chevron-left" className="h-5 w-5" />
                  </button>
                  {visiblePages.map((pageNumber) => (
                    <button
                      key={pageNumber}
                      onClick={() => changePage(pageNumber)}
                      className={`relative inline-flex items-center border border-muted-200 px-4 py-2 text-sm font-medium ${
                        pageNumber === page
                          ? 'z-10 bg-primary-500 text-white dark:bg-primary-500'
                          : 'bg-white text-muted-500 hover:bg-muted-50 dark:bg-muted-950 dark:text-muted-400 dark:hover:bg-muted-900'
                      } dark:border-muted-800`}
                    >
                      {pageNumber}
                    </button>
                  ))}
                  <button
                    onClick={() => changePage(page + 1)}
                    disabled={page === pagination.totalPages}
                    className="relative inline-flex items-center rounded-r-md border border-muted-200 bg-white px-2 py-2 text-sm font-medium text-muted-500 hover:bg-muted-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 dark:hover:bg-muted-900"
                  >
                    <span className="sr-only">Próximo</span>
                    <Icon icon="lucide:chevron-right" className="h-5 w-5" />
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}

        {/* Modal de criação / visualização (o formulário é auto-contido) */}
        <Modal open={isModalOpen} size="xl" onBackdropClick={handleCloseModal}>
          {isModalOpen && (
            <PatientForm
              key={selectedId ?? 'new'}
              id={selectedId}
              onSuccess={handleSuccess}
              onClose={handleCloseModal}
            />
          )}
        </Modal>
      </main>
    </Layout>
  );
};

export default HealthPatientListPage;
