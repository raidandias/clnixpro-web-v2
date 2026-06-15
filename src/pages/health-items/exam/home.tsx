import React, { useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import Card from '@/components/elements/base/card/Card';
import Modal from '@/components/elements/base/modal/Modal';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import Select from '@/components/elements/form/select/Select';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';

import { formatToCurrency } from '@/utils/currency';
import { useItemCatalogExam } from '@/modules/health/item-catalog-exam/use-item-catalog-exam.hook';
import ItemCatalogExamForm from '@/modules/health/item-catalog-exam/components/form/item-catalog-exam.form';
import type { PageInfo } from '@/sdk/health-items';

type ModalState =
  | { open: false; mode: null; id?: undefined }
  | { open: true; mode: 'create' }
  | { open: true; mode: 'edit'; id: string };

const initialPageInfo: PageInfo = {
  nextPage: { page: 0, url: null },
  prevPage: { page: 0, url: null },
  totalPages: 0,
  perPage: 20,
  remainingPages: 0,
  totalItems: 0,
  page: 1,
};

const HealthItemsExamListPage = () => {
  const { exams, loading, error, findAll } = useItemCatalogExam();

  const [pagination, setPagination] = useState<PageInfo>(initialPageInfo);
  const [perPage, setPerPage] = useState(20);
  const [page, setPage] = useState(1);
  const [sorted] = useState<{ field: string; rule: 'asc' | 'desc' }>({
    field: '',
    rule: 'asc',
  });
  const [modal, setModal] = useState<ModalState>({ open: false, mode: null });

  const loadExams = () => {
    findAll({ page: page.toString(), perPage: perPage.toString() });
  };

  useEffect(() => {
    loadExams();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perPage, page]);

  // Keep local pagination in sync with the latest fetched payload.
  useEffect(() => {
    if (exams?.pageInfo) {
      setPagination(exams.pageInfo);
    }
  }, [exams]);

  const changePage = (next: string | number) => {
    if (Number(next) >= 1 && Number(next) <= pagination?.totalPages) {
      setPage(Number(next));
    }
  };

  const getVisiblePages = (currentPage: number, totalPages: number) => {
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    if (currentPage === 1) return [1, 2, 3];
    if (currentPage === totalPages) {
      return [totalPages - 2, totalPages - 1, totalPages];
    }
    return [currentPage - 1, currentPage, currentPage + 1];
  };

  const visiblePages = getVisiblePages(
    Number(page),
    Number(pagination.totalPages),
  );

  const openCreate = () => setModal({ open: true, mode: 'create' });
  const openEdit = (id: string) => setModal({ open: true, mode: 'edit', id });
  const closeModal = () => setModal({ open: false, mode: null });

  const handleSuccess = () => {
    closeModal();
    loadExams();
  };

  const rows = exams?.data ?? [];
  const isLoading = loading && rows.length === 0;
  const isError = !!error && rows.length === 0;
  const isEmpty = !isLoading && !isError && rows.length === 0;

  return (
    <Layout title="Todos os Exames" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main id="exams-list-wrapper">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Todos os Exames
            </h2>
          </div>
          <div className="flex w-full items-center justify-between md:w-auto md:justify-end">
            <Button
              type="button"
              color="primary"
              shape="smooth"
              className="flex items-center gap-2"
              onClick={openCreate}
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Exame</span>
            </Button>
          </div>
        </div>

        {/* Content */}
        {isLoading ? (
          <TableSkeleton rows={6} cols={6} />
        ) : isError ? (
          <ErrorState
            title="Erro ao carregar exames"
            description={
              error?.message ??
              'Nao foi possivel carregar a lista de exames. Tente novamente.'
            }
            onRetry={loadExams}
          />
        ) : isEmpty ? (
          <EmptyState
            icon="arcticons:samsung-finder"
            title="Nenhum exame encontrado"
            description="Nao encontramos nenhum exame cadastrado. Comece criando um novo."
            actionLabel="Novo Exame"
            onAction={openCreate}
          />
        ) : (
          <Card color="default" shape="smooth" className="overflow-hidden">
            <div className="flex w-full flex-col overflow-x-auto">
              <table className="w-full bg-white font-sans dark:bg-muted-950">
                <thead className="border-b border-muted-200 dark:border-muted-800">
                  <tr className="divide-x divide-muted-200 dark:divide-muted-800">
                    <th className="w-[24%] p-4 text-start">
                      <HeadCell
                        label="Nome"
                        sortFn={() => {}}
                        sortField="name"
                        sorted={sorted}
                      />
                    </th>
                    <th className="w-[20%] p-4 text-start">
                      <HeadCell
                        label="Titulo"
                        sortFn={() => {}}
                        sortField="title"
                        sorted={sorted}
                      />
                    </th>
                    <th className="w-[15%] p-4 text-start">
                      <HeadCell
                        label="Preco"
                        sortFn={() => {}}
                        sortField="price"
                        sorted={sorted}
                      />
                    </th>
                    <th className="w-[15%] p-4 text-start">
                      <HeadCell
                        label="Custo"
                        sortFn={() => {}}
                        sortField="costPrice"
                        sorted={sorted}
                      />
                    </th>
                    <th className="w-[14%] p-4 text-start">
                      <HeadCell
                        label="Duracao"
                        sortFn={() => {}}
                        sortField="duration"
                        sorted={sorted}
                      />
                    </th>
                    <th className="w-[12%] p-4 text-end">
                      <span className="text-xs font-medium uppercase text-muted-400 dark:text-muted-500">
                        Acoes
                      </span>
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {rows.map((exam) => (
                    <tr
                      key={exam.id}
                      className="border-b border-muted-200 transition-colors duration-300 last:border-none hover:bg-muted-200/40 dark:border-muted-800 dark:hover:bg-muted-900/60"
                    >
                      <td className="px-4 py-3 align-middle">
                        <span className="line-clamp-1 text-sm text-muted-700 dark:text-muted-200">
                          {exam.name}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <span className="line-clamp-1 text-sm text-muted-500">
                          {exam.title}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <span className="line-clamp-1 text-sm text-muted-500">
                          {formatToCurrency(exam.price)}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <span className="line-clamp-1 text-sm text-muted-500">
                          {formatToCurrency(exam.costPrice)}
                        </span>
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <span className="line-clamp-1 text-sm text-muted-500">
                          {exam.duration} min
                        </span>
                      </td>
                      <td className="px-4 py-3 align-middle">
                        <div className="flex w-full justify-end">
                          <IconButton
                            type="button"
                            size="sm"
                            shape="full"
                            title="Editar exame"
                            onClick={() => openEdit(exam.id)}
                          >
                            <Icon
                              icon="lucide:pencil"
                              className="h-4 w-4"
                            />
                          </IconButton>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Pagination */}
        {!isLoading && !isError && !isEmpty && (
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center">
              <div className="hidden items-center gap-2 rounded-xl border border-muted-200 bg-white py-1 pe-3 ps-1 dark:border-muted-800 dark:bg-muted-950 md:flex">
                <Select
                  color="contrast"
                  value={pagination?.perPage.toString()}
                  onChange={(e) => {
                    setPage(1);
                    setPerPage(+e.target.value);
                  }}
                  options={['20', '50', '100']}
                />
                <p className="whitespace-nowrap font-sans text-sm text-muted-400">
                  Por pagina
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end divide-x divide-muted-300 dark:divide-muted-800">
              <div className="flex items-center px-6">
                <button
                  type="button"
                  onClick={() => setPage(1)}
                  className="cursor-pointer text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                >
                  <span>Primeira pagina</span>
                </button>
                <span className="cursor-pointer px-2 text-sm text-muted-400">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => setPage(pagination?.totalPages)}
                  className="cursor-pointer text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
                >
                  <span>Ultima pagina</span>
                </button>
              </div>

              <div className="flex items-center justify-end ps-6">
                <div className="flex items-center gap-1 rounded-full border border-muted-200 bg-white p-1 dark:border-muted-800 dark:bg-muted-950">
                  {(page ?? 1) > 1 && (
                    <button
                      type="button"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 text-muted-500 transition-all duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                      onClick={() => changePage((page ?? 1) - 1)}
                    >
                      <Icon width={16} height={16} icon="lucide:chevron-left" />
                    </button>
                  )}

                  {visiblePages.map((pageNext) => (
                    <button
                      type="button"
                      key={pageNext}
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none p-0 transition-all duration-300 ${
                        pageNext === page
                          ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                          : 'bg-transparent text-muted-500 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100'
                      }`}
                      onClick={() => changePage(pageNext)}
                    >
                      <span className="text-[.9rem]">{pageNext}</span>
                    </button>
                  ))}

                  {Number(page) < pagination.totalPages && (
                    <button
                      type="button"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 text-muted-500 transition-all duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                      onClick={() => changePage(page + 1)}
                    >
                      <Icon width={16} height={16} icon="lucide:chevron-right" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Create / Edit modal */}
      <Modal open={modal.open} size="3xl" onBackdropClick={closeModal}>
        {modal.open ? (
          <ItemCatalogExamForm
            id={modal.mode === 'edit' ? modal.id : undefined}
            onSuccess={handleSuccess}
            onClose={closeModal}
          />
        ) : null}
      </Modal>
    </Layout>
  );
};

export default HealthItemsExamListPage;
