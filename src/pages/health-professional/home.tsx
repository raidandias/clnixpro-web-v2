import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { Icon } from '@iconify/react';

import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import {
  TableSkeleton,
  EmptyState,
  ErrorState,
} from '@/components/elements/base/skeleton';
import { useProfessional } from '@/modules/professional/use-professional.hook';
import type { PageInfo } from '@/sdk/health-items';

const HealthProfessionalListPage = () => {
  const router = useRouter();
  const { professionals, loading, error, findAll } = useProfessional();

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

  useEffect(() => {
    loadProfessionals();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perPage, page]);

  const loadProfessionals = async () => {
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

  const visiblePages = getVisiblePages(Number(page), Number(pagination.totalPages));

  const list = professionals?.data ?? [];
  const hasData = list.length > 0;
  const showError = !loading && !!error;
  const showEmpty = !loading && !error && !hasData;
  const showTable = !loading && !error && hasData;

  return (
    <Layout title="Todos os Profissionais" color="muted">
      <main id="professionals-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Todos os Profissionais
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Gerencie os profissionais de saúde cadastrados.
            </p>
          </div>
          <div className="flex w-full items-center justify-end md:w-auto">
            <ButtonLink
              href="/health-professional/save"
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Profissional</span>
            </ButtonLink>
          </div>
        </div>

        {/* Loading */}
        {loading && <TableSkeleton rows={6} cols={5} />}

        {/* Error */}
        {showError && (
          <ErrorState
            title="Erro ao carregar profissionais"
            description="Não foi possível obter a lista de profissionais. Tente novamente."
            onRetry={loadProfessionals}
          />
        )}

        {/* Empty */}
        {showEmpty && (
          <EmptyState
            icon="lucide:user-plus"
            title="Nenhum profissional cadastrado"
            description="Comece adicionando o primeiro profissional de saúde da sua clínica."
            actionLabel="Novo Profissional"
            onAction={() => router.push('/health-professional/save')}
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
                    <th className="w-[26%] px-4 py-3 text-start">
                      <HeadCell
                        label="Email"
                        sortField="email"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[18%] px-4 py-3 text-start">
                      <HeadCell
                        label="Ocupação"
                        sortField="ocupation"
                        sorted={sorted}
                        onSort={handleSort}
                      />
                    </th>
                    <th className="w-[20%] px-4 py-3 text-start">
                      <HeadCell
                        label="Telefone"
                        sortField="phone"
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
                  {list.map((professional: any) => (
                    <tr
                      key={professional.id}
                      className="transition-colors hover:bg-muted-50 dark:hover:bg-muted-900/40"
                    >
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
                          {professional.user?.name ?? '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {professional.user?.email ?? '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full bg-muted-100 px-2.5 py-1 font-sans text-xs font-medium text-muted-600 dark:bg-muted-900 dark:text-muted-300">
                          {professional.ocupation ?? '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                          {professional.user?.phoneNumber
                            ? `+${professional.user.countryCodePhone} (${professional.user.areaCodePhone}) ${professional.user.phoneNumber}`
                            : '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-end">
                        <DropdownAction>
                          <ActionItem
                            icon="lucide:edit"
                            text="Editar"
                            subtext="Editar o profissional"
                            href={`/health-professional/save?id=${professional.id}`}
                          />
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
                      {pagination.totalItems === 0
                        ? 0
                        : (page - 1) * perPage + 1}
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
    </Layout>
  );
};

export default HealthProfessionalListPage;
