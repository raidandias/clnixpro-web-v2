'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Fuse from 'fuse.js';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import HeadCell from '@/components/elements/base/datatable/HeadCell';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select//Select';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

import { data } from '@/data/datatable-advanced';

type Data = typeof data;

const DatatableAdvanced = () => {
  const [pages, setPages] = useState<number[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [offset, setOffset] = useState(10);
  const [items, setItems] = useState<Data>(data);
  const [view, setView] = useState(10);
  const [sorted, setSorted] = useState<{ field: string; rule: 'asc' | 'desc' }>(
    {
      field: '',
      rule: 'asc',
    },
  );

  const [pagination, setPagination] = useState({
    total: data.length,
    lastPage: Math.ceil(data.length / 10),
    perPage: 10,
    currentPage: 1,
    from: 1,
    to: 1 * 10,
  });

  const startIndex = (currentPage - 1) * view;
  const endIndex = startIndex + view;

  const pageItems = items.slice(startIndex, endIndex);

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

  function checkView(index: number) {
    return index > pagination.to || index < pagination.from ? false : true;
  }

  function checkPage(item: number) {
    if (item <= currentPage + 5) {
      return true;
    }
    return false;
  }

  function search(value: string) {
    if (value.length > 1) {
      const options = {
        shouldSort: true,
        keys: ['name', 'job'],
        threshold: 0,
      };
      const fuse = new Fuse(data, options);

      setItems(fuse.search(value).map((elem) => elem.item));
    } else {
      setItems(data);
    }

    changePage(1);
    showPages();
  }

  function sort(field: string, rule: 'asc' | 'desc') {
    const copy = [...items];
    copy.sort(compareOnKey(field, rule));

    setItems(copy);
    setSorted({ field, rule });
  }

  const showPages = useCallback(() => {
    const _pages = [];
    let from = pagination.currentPage - Math.ceil(offset / 2);
    if (from < 1) {
      from = 1;
    }
    let to = from + offset - 1;
    if (to > pagination.lastPage) {
      to = pagination.lastPage;
    }
    while (from <= to) {
      _pages.push(from);
      from++;
    }
    setPages(_pages);
  }, [offset, pagination.currentPage, pagination.lastPage]);

  const changePage = useCallback(
    (page: number) => {
      if (page >= 1 && page <= pagination.lastPage) {
        setCurrentPage(page);

        const total = items.length;
        const lastPage = Math.ceil(total / view) || 1;
        const from = (page - 1) * view + 1;
        let to = page * view;
        if (page === lastPage) {
          to = total;
        }

        setPagination((p) => ({
          ...p,
          total,
          lastPage,
          perPage: view,
          currentPage,
          from,
          to,
        }));

        showPages();
      }
    },
    [currentPage, items.length, pagination.lastPage, showPages, view],
  );

  useEffect(() => {
    changePage(currentPage);
    showPages();
  }, [changePage, currentPage, showPages]);

  return (
    <Layout title="Advanced Datatable" color="muted">
      <main id="datatable">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light text-muted-800 dark:text-muted-100">
              Advanced
            </h2>
          </div>
          <div className="flex items-center justify-end gap-3">
            <div className="hidden w-full sm:block md:w-auto">
              <Input
                icon="lucide:search"
                color="contrast"
                placeholder="Search..."
                onChange={(e) => search(e.target.value)}
              />
            </div>
            <Button color="primary" variant="solid">
              <Icon width={16} icon="lucide:plus" className="!min-w-[16px]" />
              <span>New Entry</span>
            </Button>
          </div>
        </div>

        <div className="flex w-full flex-col overflow-x-auto lg:overflow-x-visible ltablet:overflow-x-visible">
          <table className="border border-muted-200 bg-white font-sans dark:border-muted-800 dark:bg-muted-950">
            <thead className="border-fade-grey-2 border-b dark:border-muted-800">
              <tr className=" divide-x divide-muted-200 dark:divide-muted-800">
                <th className="w-[20%] p-4">
                  <HeadCell
                    label="Name"
                    sortFn={sort}
                    sortField="name"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Rating"
                    sortFn={sort}
                    sortField="rating"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[20%] p-4">
                  <HeadCell
                    label="Office"
                    sortFn={sort}
                    sortField="office"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[15%] p-4">
                  <HeadCell
                    label="Skills"
                    sortFn={sort}
                    sortField="skills"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[10%] p-4">
                  <HeadCell
                    label="Extn"
                    sortFn={sort}
                    sortField="extn"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[10%] p-4">
                  <HeadCell
                    label="Started"
                    sortFn={sort}
                    sortField="startDate"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[10%] p-4">
                  <HeadCell
                    label="Salary"
                    sortFn={sort}
                    sortField="salary"
                    sorted={sorted}
                  />
                </th>
                <th className="w-[10%] p-4 text-end">
                  <span className="text-xs font-medium uppercase text-muted-400 dark:text-muted-500">
                    Actions
                  </span>
                </th>
              </tr>
            </thead>

            <tbody>
              {pageItems.map((user, i) => (
                <tr
                  key={i}
                  className={`border-b border-muted-200 transition-colors duration-300 last:border-none hover:bg-muted-200/40 dark:border-muted-800 dark:hover:bg-muted-900/60`}
                >
                  <td className="px-4 py-3 align-middle">
                    <div className="flex items-center gap-2">
                      {user.picture ? (
                        <Avatar size="xxs" src={user.picture} />
                      ) : (
                        <Avatar
                          size="xxs"
                          src="/img/avatars/placeholder.webp"
                          className="dark:invert"
                        />
                      )}

                      <div>
                        <p className="line-clamp-1 text-sm text-muted-800 dark:text-muted-100">
                          {user.name}
                        </p>
                        <span className="line-clamp-1 text-xs text-muted-400">
                          {user.position}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <div className="flex items-center gap-1">
                      <Icon
                        icon="uiw:star-on"
                        className={`h-3 w-3 ${
                          user.rating >= 1
                            ? 'text-yellow-400'
                            : 'text-muted-300 dark:text-muted-700'
                        }`}
                      />
                      <Icon
                        icon="uiw:star-on"
                        className={`h-3 w-3 ${
                          user.rating >= 2
                            ? 'text-yellow-400'
                            : 'text-muted-300 dark:text-muted-700'
                        }`}
                      />
                      <Icon
                        icon="uiw:star-on"
                        className={`h-3 w-3 ${
                          user.rating >= 3
                            ? 'text-yellow-400'
                            : 'text-muted-300 dark:text-muted-700'
                        }`}
                      />
                      <Icon
                        icon="uiw:star-on"
                        className={`h-3 w-3 ${
                          user.rating >= 4
                            ? 'text-yellow-400'
                            : 'text-muted-300 dark:text-muted-700'
                        }`}
                      />
                      <Icon
                        icon="uiw:star-on"
                        className={`h-3 w-3 ${
                          user.rating === 5
                            ? 'text-yellow-400'
                            : 'text-muted-300 dark:text-muted-700'
                        }`}
                      />
                    </div>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <div className="flex items-center gap-2">
                      <Icon
                        icon={`circle-flags:${user.country}`}
                        className="h-6 w-6"
                      />
                      <span className="line-clamp-1 text-sm text-muted-500">
                        {user.office}
                      </span>
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center gap-4">
                      {user.skills.slice(0, 3).map((skill, i) => (
                        <ToolTip key={i} content={skill.name}>
                          <Icon icon={skill.icon} className="h-4 w-4" />
                        </ToolTip>
                      ))}

                      {user.skills.length > 3 && (
                        <Avatar
                          size="xxs"
                          text={`+${user.skills.length - 3}`}
                        />
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-400">
                      {user.extn}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {user.startDate}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <span className="line-clamp-1 text-sm text-muted-500">
                      {user.salary}
                    </span>
                  </td>
                  <td className="px-4 py-3 align-middle">
                    <div className="flex w-full justify-end">
                      <DropdownAction orientation="end">
                        <ActionItem
                          icon="ph:eye-duotone"
                          text="Details"
                          subtext="View record details"
                        />
                        <ActionItem
                          icon="ph:star-duotone"
                          text="Favorite"
                          subtext="Mark as favorite"
                        />
                        <ActionItem
                          icon="ph:trash-duotone"
                          text="Delete"
                          subtext="Delete this record"
                        />
                      </DropdownAction>
                    </div>
                  </td>
                </tr>
              ))}
              {!pagination.total && (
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
                value={pagination.perPage.toString()}
                onChange={(e) => {
                  setView(+e.target.value);
                }}
                options={['5', '10', '25', '50', '100']}
              />
              <p className="whitespace-nowrap font-sans text-sm text-muted-400">
                Per page
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end divide-x divide-muted-300 dark:divide-muted-800">
            <div className="flex items-center px-6">
              <button
                type="button"
                onClick={() => changePage(1)}
                className="cursor-pointer text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
              >
                <span>First</span>
              </button>
              <span className="cursor-pointer px-2 text-sm text-muted-400">
                ·
              </span>
              <button
                type="button"
                onClick={() => changePage(pagination.lastPage)}
                className="cursor-pointer text-sm text-muted-400 underline-offset-4 hover:text-primary-500 hover:underline"
              >
                <span>Last</span>
              </button>
            </div>
            <div className="flex items-center justify-end ps-6">
              <div className="flex items-center gap-1 rounded-full border border-muted-200 bg-white p-1 dark:border-muted-800 dark:bg-muted-950">
                <button
                  type="button"
                  onClick={() => changePage(currentPage - 1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 text-muted-500 transition-all duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                >
                  <Icon width={16} height={16} icon="lucide:chevron-left" />
                </button>
                {pages.map((page, i) => (
                  <button
                    type="button"
                    key={i}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none  p-0 transition-all duration-300 ${
                      currentPage == page
                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20'
                        : 'bg-transparent text-muted-500 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100'
                    }`}
                    onClick={() => changePage(page)}
                  >
                    <span className="text-[.9rem]">{page}</span>
                  </button>
                ))}
                <button
                  onClick={() => changePage(currentPage + 1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-none bg-transparent p-0 text-muted-500 transition-all duration-300 hover:bg-muted-100 hover:text-muted-600 dark:hover:bg-muted-800 dark:hover:text-muted-100"
                >
                  <Icon width={16} height={16} icon="lucide:chevron-right" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default DatatableAdvanced;
