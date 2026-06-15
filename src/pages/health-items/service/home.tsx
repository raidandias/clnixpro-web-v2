import React, { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Modal from '@/components/elements/base/modal/Modal';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';
import { formatToCurrency } from '@/utils/currency';
import { useItemCatalogService } from '@/modules/health/item-catalog-service/use-item-catalog-service.hook';
import ItemCatalogServiceForm from '@/modules/health/item-catalog-service/components/form/item-catalog-service.form';
import type { PageInfo } from '@/sdk/health-items';

const HealthServiceListPage = () => {
  const { services, loading, error, findAll } = useItemCatalogService();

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
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>({
    field: 'name',
    rule: 'asc',
  });

  // Modal (create/edit)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  const loadServices = () => {
    const params = {
      page: page.toString(),
      perPage: perPage.toString(),
    };

    findAll(params);
  };

  useEffect(() => {
    loadServices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perPage, page]);

  useEffect(() => {
    if (services?.pageInfo) {
      setPagination(services.pageInfo);
    }
  }, [services]);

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

  const handleSort = (field: string, rule: 'asc' | 'desc') => {
    setSorted({ field, rule });
  };

  const openCreateModal = () => {
    setSelectedId(undefined);
    setIsModalOpen(true);
  };

  const openEditModal = (id: string) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedId(undefined);
  };

  const handleSuccess = () => {
    closeModal();
    loadServices();
  };

  const visiblePages = getVisiblePages(Number(page), Number(pagination.totalPages));

  const list = services?.data ?? [];
  const hasData = list.length > 0;
  const showError = !loading && !!error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  return (
    <Layout title="Todos os Procedimentos" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main id="services-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Todos os Procedimentos
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Gerencie os procedimentos cadastrados na sua clínica.
            </p>
          </div>
          <div className="flex w-full items-center justify-end md:w-auto">
            <Button
              type="button"
              color="primary"
              shape="smooth"
              className="flex items-center gap-2"
              onClick={openCreateModal}
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Procedimento</span>
            </Button>
          </div>
        </div>

        {/* Loading */}
        {loading && <TableSkeleton rows={6} cols={6} />}

        {/* Error */}
        {showError && (
          <ErrorState
            title="Erro ao carregar procedimentos"
            description="Não foi possível obter a lista de procedimentos. Tente novamente."
            onRetry={loadServices}
          />
        )}

        {/* Empty */}
        {showEmpty && (
          <EmptyState
            icon="lucide:clipboard-list"
            title="Nenhum procedimento cadastrado"
            description="Comece adicionando o primeiro procedimento da sua clínica."
            actionLabel="Novo Procedimento"
            onAction={openCreateModal}
          />
        )}

        {/* Data */}
        {showTable && (
          <Card color="contrast" shape="curved" className="overflow-hidden">
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse font-sans">
                <thead className="border-b border-muted-200 bg-muted-50 dark:border-muted-800 dark:bg-muted-900/40">
                  <tr>
                    <th className="w-[24%] px-4 py-3 text-start">
                      <HeadCell
                        label="Nome"
                        sortField="name"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[20%] px-4 py-3 text-start">
                      <HeadCell
                        label="Título"
                        sortField="title"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[15%] px-4 py-3 text-start">
                      <HeadCell
                        label="Preço"
                        sortField="price"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[15%] px-4 py-3 text-start">
                      <HeadCell
                        label="Custo"
                        sortField="costPrice"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[14%] px-4 py-3 text-start">
                      <HeadCell
                        label="Duração"
                        sortField="duration"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[12%] px-4 py-3 text-end">
                      <HeadCell label="Ações" sortField="" sorted={sorted} />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
                  {list.map((service) => (
                    <tr
                      key={service.id}
                      className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
                    >
                      <td className="px-4 py-3">
                        <span className="line-clamp-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                          {service.name}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="line-clamp-1 font-sans text-sm text-muted-500 dark:text-muted-400">
                          {service.title}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {formatToCurrency(service.price)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {formatToCurrency(service.costPrice)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full bg-muted-100 px-2.5 py-1 font-sans text-xs font-medium text-muted-600 dark:bg-muted-900 dark:text-muted-300">
                          {service.duration} min
                        </span>
                      </td>
                      <td className="px-4 py-3 text-end">
                        <DropdownAction>
                          <button
                            type="button"
                            className="w-full text-start"
                            onClick={() => openEditModal(service.id)}
                          >
                            <ActionItem
                              icon="lucide:edit"
                              text="Editar"
                              subtext="Editar o procedimento"
                            />
                          </button>
                        </DropdownAction>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Paginação */}
            <div className="flex items-center justify-between border-t border-muted-200 px-4 py-3 dark:border-muted-800 sm:px-6">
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
          </Card>
        )}
      </main>

      {/* Modal: criar / editar */}
      <Modal open={isModalOpen} size="3xl" onBackdropClick={closeModal}>
        {isModalOpen ? (
          <ItemCatalogServiceForm
            key={selectedId ?? 'new'}
            id={selectedId}
            onSuccess={handleSuccess}
            onClose={closeModal}
          />
        ) : null}
      </Modal>
    </Layout>
  );
};

export default HealthServiceListPage;
