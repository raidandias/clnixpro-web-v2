import React, { useCallback, useEffect, useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import Button from '@/components/elements/base/button/Button';
import Modal from '@/components/elements/base/modal/Modal';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';

import { formatToCurrency } from '@/utils/currency';
import { formatDate } from '@/utils/date';

import { useItemCatalogProduct } from '@/modules/health/item-catalog-product/use-item-catalog-product.hook';
import ItemProductForm from '@/modules/health/item-catalog-product/components/form/item-catalog-product.form';

import type {
  FindOneItemCatalogProductOutputDto,
  PageInfo,
} from '@/sdk/health-items';

const initialPageInfo: PageInfo = {
  page: 1,
  nextPage: { page: 0, url: null },
  prevPage: { page: 0, url: null },
  totalPages: 0,
  perPage: 20,
  remainingPages: 0,
  totalItems: 0,
};

const HealthItemsProductListPage = () => {
  const { products, loading, error, findAll } = useItemCatalogProduct();

  const [pagination, setPagination] = useState<PageInfo>(initialPageInfo);
  const [perPage] = useState(20);
  const [page, setPage] = useState(1);
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>({
    field: 'name',
    rule: 'asc',
  });

  // Estado do modal (criar / editar).
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  const loadProducts = useCallback(async () => {
    const params = {
      page: page.toString(),
      perPage: perPage.toString(),
    };

    try {
      await findAll(params);
    } catch {
      // erro tratado via estado `error` do hook
    }
  }, [findAll, page, perPage]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (products?.pageInfo) {
      setPagination(products.pageInfo);
    }
  }, [products]);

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

  const openCreate = () => {
    setEditingId(undefined);
    setIsFormOpen(true);
  };

  const openEdit = (id: string) => {
    setEditingId(id);
    setIsFormOpen(true);
  };

  const closeModal = () => {
    setIsFormOpen(false);
    setEditingId(undefined);
  };

  const handleSuccess = () => {
    closeModal();
    loadProducts();
  };

  const visiblePages = getVisiblePages(Number(page), Number(pagination.totalPages));

  const list: FindOneItemCatalogProductOutputDto[] = products?.data ?? [];
  const hasData = list.length > 0;
  const showError = !loading && !!error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  return (
    <Layout title="Todos os Produtos" color="muted">
      <Toaster
        position="top-center"
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <main id="products-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Todos os Produtos
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Gerencie os produtos do catálogo da sua clínica.
            </p>
          </div>
          <div className="flex w-full items-center justify-end md:w-auto">
            <Button
              type="button"
              color="primary"
              onClick={openCreate}
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Produto</span>
            </Button>
          </div>
        </div>

        {/* Loading */}
        {loading && <TableSkeleton rows={6} cols={6} />}

        {/* Error */}
        {showError && (
          <ErrorState
            title="Erro ao carregar produtos"
            description="Não foi possível obter a lista de produtos. Tente novamente."
            onRetry={loadProducts}
          />
        )}

        {/* Empty */}
        {showEmpty && (
          <EmptyState
            icon="lucide:package-plus"
            title="Nenhum produto cadastrado"
            description="Comece adicionando o primeiro produto do catálogo da sua clínica."
            actionLabel="Novo Produto"
            onAction={openCreate}
          />
        )}

        {/* Data */}
        {showTable && (
          <Card color="contrast" shape="curved" className="overflow-hidden">
            <div className="w-full overflow-x-auto">
              <table className="w-full border-collapse font-sans">
                <thead className="border-b border-muted-200 bg-muted-50 dark:border-muted-800 dark:bg-muted-900/40">
                  <tr>
                    <th className="w-[28%] px-4 py-3 text-start">
                      <HeadCell
                        label="Nome"
                        sortField="name"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[18%] px-4 py-3 text-start">
                      <HeadCell
                        label="Fabricante"
                        sortField="manufacturer"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[16%] px-4 py-3 text-start">
                      <HeadCell
                        label="Preço"
                        sortField="price"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[16%] px-4 py-3 text-start">
                      <HeadCell
                        label="Custo"
                        sortField="costPrice"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[14%] px-4 py-3 text-start">
                      <HeadCell
                        label="Validade"
                        sortField="expiryAt"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[8%] px-4 py-3 text-end">
                      <HeadCell label="Ações" sortField="" sorted={sorted} />
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-muted-200 dark:divide-muted-800">
                  {list.map((product) => (
                    <tr
                      key={product.id}
                      className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
                    >
                      <td className="px-4 py-3">
                        <span className="line-clamp-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                          {product.title
                            ? `${product.name} - ${product.title}`
                            : product.name}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="line-clamp-1 font-sans text-sm text-muted-500 dark:text-muted-400">
                          {product.manufacturer || '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {formatToCurrency(Number(product.price), 'BRL')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {formatToCurrency(Number(product.costPrice), 'BRL')}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {product.expiryAt
                            ? formatDate(product.expiryAt, 'dd/mm/yyyy')
                            : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-end">
                        <DropdownAction>
                          <button
                            type="button"
                            onClick={() => openEdit(product.id)}
                            className="group/option mx-2 flex w-[calc(100%-1rem)] cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-start transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                          >
                            <Icon
                              icon="lucide:edit"
                              className="h-5 w-5 text-muted-400 transition-colors duration-300 group-hover/option:text-primary-500"
                            />
                            <div className="font-sans">
                              <span className="block text-xs font-normal leading-tight text-muted-800 dark:text-muted-100">
                                Editar
                              </span>
                              <span className="block text-xs leading-tight text-muted-400">
                                Editar o produto
                              </span>
                            </div>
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
                  type="button"
                  onClick={() => changePage(page - 1)}
                  disabled={page === 1}
                  className="relative inline-flex items-center rounded-md border border-muted-200 bg-white px-4 py-2 text-sm font-medium text-muted-700 hover:bg-muted-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-200 dark:hover:bg-muted-900"
                >
                  Anterior
                </button>
                <button
                  type="button"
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
                      type="button"
                      onClick={() => changePage(page - 1)}
                      disabled={page === 1}
                      className="relative inline-flex items-center rounded-l-md border border-muted-200 bg-white px-2 py-2 text-sm font-medium text-muted-500 hover:bg-muted-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-muted-800 dark:bg-muted-950 dark:text-muted-400 dark:hover:bg-muted-900"
                    >
                      <span className="sr-only">Anterior</span>
                      <Icon icon="lucide:chevron-left" className="h-5 w-5" />
                    </button>
                    {visiblePages.map((pageNumber) => (
                      <button
                        type="button"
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
                      type="button"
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

        {/* Modal criar / editar */}
        <Modal open={isFormOpen} size="3xl" onBackdropClick={closeModal}>
          <div className="max-h-[85vh] overflow-y-auto">
            {isFormOpen ? (
              <ItemProductForm
                key={editingId ?? 'new'}
                id={editingId}
                onSuccess={handleSuccess}
                onClose={closeModal}
              />
            ) : null}
          </div>
        </Modal>
      </main>
    </Layout>
  );
};

export default HealthItemsProductListPage;
