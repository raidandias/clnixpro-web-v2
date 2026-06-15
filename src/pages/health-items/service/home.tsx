import React, { useEffect, useState } from 'react';

import ButtonLink from "@/components/elements/base/button-link/ButtonLink";
import Layout from "@/layouts/Default";
import { Icon } from "@iconify/react";
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import { formatToCurrency } from '@/utils/currency';
import Select from '@/components/elements/form/select/Select';
import { useItemCatalogService } from '@/modules/health/item-catalog-service/use-item-catalog-service.hook';
import { useRouter } from 'next/router';
import type { PageInfo } from '@/sdk/health-items';

const HealthServiceListPage = () => {
  const router = useRouter();
  const { services, loading, findAll } = useItemCatalogService();

  const initialPageInfo: PageInfo = {
    nextPage: { page: 0, url: null },
    prevPage: { page: 0, url: null },
    totalPages: 0,
    perPage: 20,
    remainingPages: 0,
    totalItems: 0,
    page: 1
  };

  const [pagination, setPagination] = useState<PageInfo>(initialPageInfo);
  const [perPage, setPerPage] = useState(20);
  const [page, setPage] = useState(1);
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>({
    field: '',
    rule: 'asc',
  });

  useEffect(() => {
    const params = {
      page: page.toString(),
      perPage: perPage.toString(),
    };

    loadServices(params);
  }, [perPage, page]);

  const loadServices = async (params: { page: string, perPage: string }) => {
    const result = await findAll(params);
    if (services?.pageInfo) {
      setPagination(services.pageInfo);
    }
  };

  const changePage = (page: string | number) => {
    if (Number(page) >= 1 && Number(page) <= pagination?.totalPages) {
      setPage(Number(page));
    }
  };

  const getVisiblePages = (currentPage: number, totalPages: number) => {
    if (totalPages <= 3) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
      if (currentPage === 1) {
        return [1, 2, 3];
      } else if (currentPage === totalPages) {
        return [totalPages - 2, totalPages - 1, totalPages];
      } else {
        return [currentPage - 1, currentPage, currentPage + 1];
      }
    }
  };

  const visiblePages = getVisiblePages(Number(page), Number(pagination.totalPages));

  return (
    <Layout title="Todos os Procedimentos" color="muted">
      <main id="services-list-wrapper">
        <div className="mb-6 flex flex-col items-start justify-between md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Todos os Procedimentos
            </h2>
          </div>
          <div className="flex w-full items-center justify-between md:w-auto md:justify-end">
            <ButtonLink
              href="/health-items/service/save"
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Procedimento</span>
            </ButtonLink>
          </div>
        </div>

        <div className="flex w-full flex-col overflow-x-auto lg:overflow-x-visible ltablet:overflow-x-visible">
          <table className="border border-muted-200 bg-white font-sans dark:border-muted-800 dark:bg-muted-950">
            <thead className="border-fade-grey-2 border-b dark:border-muted-800">
              <tr className="divide-x divide-muted-200 dark:divide-muted-800">
                <th className="w-[20%] p-4">
                  <HeadCell
                    label="Nome"
                    sortFn={() => { }}
                    sortField="name"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Título"
                    sortFn={() => { }}
                    sortField="title"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Preço"
                    sortFn={() => { }}
                    sortField="price"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Custo"
                    sortFn={() => { }}
                    sortField="costPrice"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Duração"
                    sortFn={() => { }}
                    sortField="duration"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[10%] p-4 text-end">
                  <span className="text-xs font-medium uppercase text-muted-400 dark:text-muted-500">
                    Ações
                  </span>
                </th>
              </tr>
            </thead>

            <tbody>
              {services?.data?.map((service) => (
                <tr
                  key={service.id}
                  className="border-b border-muted-200 transition-colors duration-300 last:border-none hover:bg-muted-200/40 dark:border-muted-800 dark:hover:bg-muted-900/60"
                >
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-400">
                      {service.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {service.title}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {formatToCurrency(service.price)}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {formatToCurrency(service.costPrice)}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {service.duration} min
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <div className="flex w-full justify-end">
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:eye-duotone"
                          text="Detalhes"
                          subtext="Ver detalhes"
                          href={`/health-items/service/save?id=${service.id}`}
                        />
                      </DropdownAction>
                    </div>
                  </td>
                </tr>
              ))}
              {!services?.data?.length && (
                <tr>
                  <td colSpan={6} className="py-3 text-center">
                    <div className="py-32">
                      <Icon
                        icon="arcticons:samsung-finder"
                        className="mx-auto h-20 w-20 text-muted-400"
                      />
                      <h3 className="mb-2 font-sans text-xl text-muted-800 dark:text-muted-100">
                        Nenhum serviço encontrado
                      </h3>
                      <p className="mx-auto max-w-[280px] font-sans text-sm text-muted-400">
                        Não encontramos nenhum serviço cadastrado.
                      </p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="hidden items-center gap-2 rounded-xl border border-muted-200 bg-white py-1 pe-3 ps-1 dark:border-muted-800 dark:bg-muted-950 md:flex">
              <Select
                color="contrast"
                value={pagination?.perPage.toString()}
                onChange={(e) => {
                  setPerPage(+e.target.value);
                }}
                options={['20', '50', '100']}
              />
              <p className="whitespace-nowrap font-sans text-sm text-muted-400">
                Por página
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
                <span>Primeira página</span>
              </button>
              <span className="cursor-pointer px-2 text-sm text-muted-400">
                ·
              </span>
              <button
                type="button"
                onClick={() => setPage(pagination?.totalPages)}
                className="cursor-pointer text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
              >
                <span>Última página</span>
              </button>
            </div>

            <div className="flex items-center justify-end ps-6">
              <div className="flex items-center gap-1 rounded-full border border-muted-200 bg-white p-1 dark:border-muted-800 dark:bg-muted-950">
                {(page ?? 1) > 1 && (
                  <button
                    type="button"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none p-0 transition-all duration-300 bg-transparent text-muted-500 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                    onClick={() => changePage((page ?? 1) - 1)}
                  >
                    <Icon width={16} height={16} icon="lucide:chevron-left" />
                  </button>
                )}

                {visiblePages.map((pageNext) => (
                  <button
                    type="button"
                    key={pageNext}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none p-0 transition-all duration-300 ${pageNext === page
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
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none p-0 transition-all duration-300 bg-transparent text-muted-500 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                    onClick={() => changePage(page + 1)}
                  >
                    <Icon width={16} height={16} icon="lucide:chevron-right" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default HealthServiceListPage;