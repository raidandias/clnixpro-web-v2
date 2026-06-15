import React, { useEffect, useState } from 'react';

import ButtonLink from "@/components/elements/base/button-link/ButtonLink";
import Layout from "@/layouts/Default";
import { Icon } from "@iconify/react";
import HeadCell from '@/components/elements/base/datatable/HeadCell';

import { data } from '@/data/datatable-advanced';
import { healthItemProductApi } from '@/sdk/api';
import type { FindAllItemCatalogProductOutputDto, FindOneItemCatalogProductOutputDto, PageInfo } from '@/sdk/health-items';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import { formatToCurrency } from '@/utils/currency';
import { formatDate } from '@/utils/date';
import Select from '@/components/elements/form/select/Select';

type Data = typeof data;

const HealthItemsListPage = () => {

  const initialPageInfo: PageInfo = {
    page: 1,
    nextPage: { page: 0, url: null },
    prevPage: { page: 0, url: null },
    totalPages: 0,
    perPage: 20,
    remainingPages: 0,
    totalItems: 0
  };

  const [items, setItems] = useState<Data>(data);
  const [products, setProducts] = useState<FindOneItemCatalogProductOutputDto[]>([])
  const [pagination, setPagination] = useState<PageInfo>(initialPageInfo)
  const [perPage, setPerPage] = useState(20);
  const [page, setPage] = useState<number>(1);
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: '',
      rule: 'asc',
    },
  );

  function compareOnKey(key: string, rule: 'asc' | 'desc') {
    return function (a: any, b: any) {
      if (typeof a[key] === 'string' && typeof b[key] === 'string') {
        if (rule === 'asc') {
          return a[key].localeCompare(b[key]);
        }
        return b[key].localeCompare(a[key]);
      }

      if (Array.isArray(a[key]) && Array.isArray(b[key])) {
        if (rule === 'asc') {
          return a[key].length - b[key].length;
        }
        return b[key].length - a[key].length;
      }

      if (rule === 'asc') {
        return a[key] - b[key];
      }

      return b[key] - a[key];
    };
  }

  function sort(field: string, rule: 'asc' | 'desc') {
    const copy = [...items];
    copy.sort(compareOnKey(field, rule));

    setItems(copy);
    setSorted({ field, rule });
  }

  const healthItemProductFindAll = async (params: { [key: string]: string | undefined }): Promise<FindAllItemCatalogProductOutputDto | undefined> => {
    try {
      const filteredParams: { [key: string]: string } = Object.fromEntries(
        Object.entries(params).filter(([_, v]) => v !== undefined)
      ) as { [key: string]: string };

      const itemProduct = await healthItemProductApi.itemCatalogProductControllerFindAll(
        filteredParams.page,
        filteredParams.perPage,
      );

      setProducts(itemProduct.data.data)
      setPagination(itemProduct.data.pageInfo)

      return itemProduct.data;
    } catch (error) {
      console.log("Teste");
    }
  }

  const changePage = (page: string | number) => {
    if (Number(page) >= 1 && Number(page) <= pagination?.totalPages) {
      setPage(Number(page));
      // Adicione lógica para buscar novos dados com base na página aqui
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

  useEffect(() => {
    const params = {
      page: page?.toString() || '1',
      perPage: perPage.toString(),
    };

    healthItemProductFindAll(params);
  }, [perPage, page]);

  return (
    <Layout title="Todos os Produtos" color="muted">
      <main id="bills-list-wrapper">
        <div className="mb-6 flex flex-col items-start justify-between md:flex-row md:items-center">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Todos os Produtos
            </h2>
          </div>
          <div className="flex w-full items-center justify-between md:w-auto md:justify-end">
            <ButtonLink
              href="/health-items/product/save"
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Produto</span>
            </ButtonLink>
          </div>
        </div>

        <div className="flex w-full flex-col overflow-x-auto lg:overflow-x-visible ltablet:overflow-x-visible">
          <table className="border border-muted-200 bg-white font-sans dark:border-muted-800 dark:bg-muted-950">
            <thead className="border-fade-grey-2 border-b dark:border-muted-800">
              <tr className=" divide-x divide-muted-200 dark:divide-muted-800">
                <th className="w-[20%] p-4">
                  <HeadCell
                    label="Nome"
                    sortFn={sort}
                    sortField="name"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Fabricante"
                    sortFn={sort}
                    sortField="manufacturer"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[20%] p-4">
                  <HeadCell
                    label="Preço"
                    sortFn={sort}
                    sortField="price"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[20%] p-4">
                  <HeadCell
                    label="Custo"
                    sortFn={sort}
                    sortField="price"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[10%] p-4">
                  <HeadCell
                    label="Válidade"
                    sortFn={sort}
                    sortField="expiryAt"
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
              {products.map((product, index) => (
                <tr
                  key={index}
                  className={`border-b border-muted-200 transition-colors duration-300 last:border-none hover:bg-muted-200/40 dark:border-muted-800 dark:hover:bg-muted-900/60`}
                >
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-400">
                      {`${product.name} - ${product.title}`}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {product.manufacturer}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {formatToCurrency(product.price, 'BRL')}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {formatToCurrency(product.costPrice, 'BRL')}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {formatDate(product.expiryAt, 'dd/mm/yyyy')}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <div className="flex w-full justify-end">
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:eye-duotone"
                          text="Detalhes"
                          subtext="Ver detalhes"
                          href={`/health-items/product/save?id=${product.id}`}
                        />
                        <ActionItem
                          icon="ph:trash-duotone"
                          text="Deletar"
                          subtext={`Deletar ${product.name}`}
                        />
                      </DropdownAction>
                    </div>
                  </td>
                </tr>
              ))}
              {!products && (
                <tr>
                  <td colSpan={5} className="py-3 text-center">
                    <div className="py-32">
                      <Icon
                        icon="arcticons:samsung-finder"
                        className="mx-auto h-20 w-20 text-muted-400"
                      />
                      <h3 className="mb-2 font-sans text-xl text-muted-800 dark:text-muted-100">
                        Nothing found
                      </h3>
                      <p className="mx-auto max-w-[280px] font-sans text-sm text-muted-400">
                        Sorry, looks like we couldn&lsquo;t find any matching
                        records. Try different search terms.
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
                <span>Primeia página</span>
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
                {/* <button
                  type="button"
                  onClick={() => setPage(pagination?.prevPage?.page || 1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 text-muted-500 transition-all duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                >
                  <Icon width={16} height={16} icon="lucide:chevron-left" />
                </button> */}



                {page > 1 && (
                  <button
                    type="button"
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none p-0 transition-all duration-300 bg-transparent text-muted-500 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                    onClick={() => changePage(page - 1)}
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




                {/* {pages.map((page, i) => (
                  <button
                    type="button"
                    key={i}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none  p-0 transition-all duration-300 ${currentPage == page
                      ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                      : 'bg-transparent text-muted-500 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100'
                      }`}
                    onClick={() => changePage(page)}
                  >
                    <span className="text-[.9rem]">{page}</span>
                  </button>
                ))} */}
                {/* <button
                  onClick={() => setPage(pagination?.nextPage?.page || pagination?.totalPages)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 text-muted-500 transition-all duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                >
                  <Icon width={16} height={16} icon="lucide:chevron-right" />
                </button> */}
              </div>
            </div>
          </div>
        </div>

      </main>
    </Layout>
  );
}

export default HealthItemsListPage;