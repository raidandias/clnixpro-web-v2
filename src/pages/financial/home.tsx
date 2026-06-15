import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';

import Button from '@/components/elements/base/button/Button';
import Card from '@/components/elements/base/card/Card';
import Modal from '@/components/elements/base/modal/Modal';
import Layout from '@/layouts/Default';
import SupplierForm from '@/modules/financial/components/form/supplier-form';
import SupplierList from '@/modules/financial/components/list/supplier-list';
import { useSupplier } from '@/modules/financial/use-supplier.hook';
import { notifyError, notifySuccess } from '@/utils/notify';
import type { PageInfo } from '@/sdk/financial';

const FinancialSupplierListPage = () => {
  const { suppliers, loading, error, findAll, remove } = useSupplier();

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

  // Controle do modal de criação / edição.
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  // Controle do modal de confirmação de exclusão.
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    loadSuppliers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perPage, page]);

  const loadSuppliers = async () => {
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

  const handleOpenEdit = (id: string) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedId(undefined);
  };

  const handleSuccess = async () => {
    handleCloseModal();
    await loadSuppliers();
  };

  const handleAskDelete = (id: string) => {
    setDeleteId(id);
  };

  const handleCancelDelete = () => {
    if (deleting) return;
    setDeleteId(null);
  };

  const handleConfirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await remove(deleteId);
      notifySuccess('Fornecedor excluído com sucesso!');
      setDeleteId(null);
      await loadSuppliers();
    } catch (err: any) {
      notifyError(err?.error?.message || 'Erro ao excluir fornecedor');
    } finally {
      setDeleting(false);
    }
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

  const list = suppliers?.data ?? [];
  const hasData = !loading && !error && list.length > 0;

  return (
    <Layout title="Fornecedores" color="muted">
      <main id="financial-suppliers-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Fornecedores
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Gerencie os fornecedores do financeiro da sua clínica.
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
              <span>Novo Fornecedor</span>
            </Button>
          </div>
        </div>

        {/* Lista (gerencia loading / erro / vazio internamente) */}
        <SupplierList
          suppliers={list}
          loading={loading}
          error={!!error}
          deletingId={deleting ? deleteId : null}
          onRetry={loadSuppliers}
          onEdit={handleOpenEdit}
          onDelete={handleAskDelete}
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

        {/* Modal de criação / edição (o formulário é auto-contido) */}
        <Modal open={isModalOpen} size="xl" onBackdropClick={handleCloseModal}>
          {isModalOpen && (
            <SupplierForm
              key={selectedId ?? 'new'}
              id={selectedId}
              onSuccess={handleSuccess}
              onClose={handleCloseModal}
            />
          )}
        </Modal>

        {/* Modal de confirmação de exclusão */}
        <Modal
          open={!!deleteId}
          size="sm"
          onBackdropClick={handleCancelDelete}
        >
          {!!deleteId && (
            <Card color="contrast">
              <div className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-danger-100 text-danger-500 dark:bg-danger-500/20">
                    <Icon icon="lucide:trash-2" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-medium text-muted-800 dark:text-muted-100">
                      Excluir fornecedor
                    </h3>
                    <p className="font-sans text-sm text-muted-400">
                      Esta ação não poderá ser desfeita.
                    </p>
                  </div>
                </div>
                <p className="font-sans text-sm text-muted-500 dark:text-muted-400">
                  Tem certeza que deseja excluir este fornecedor?
                </p>
              </div>
              <div className="border-t border-muted-200 p-6 dark:border-muted-800">
                <div className="flex items-center justify-end gap-x-2">
                  <Button
                    type="button"
                    color="muted"
                    className="h-10"
                    onClick={handleCancelDelete}
                    disabled={deleting}
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="button"
                    color="danger"
                    className="h-10"
                    onClick={handleConfirmDelete}
                    loading={deleting}
                    disabled={deleting}
                  >
                    Excluir
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </Modal>
      </main>
    </Layout>
  );
};

export default FinancialSupplierListPage;
