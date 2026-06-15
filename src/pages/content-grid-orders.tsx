import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Input from '@/components/elements/form/input/Input';
import Pagination from '@/components/elements/base/pagination/Pagination';
import Progress from '@/components/elements/base/progress/Progress';
import Select from '@/components/elements/form/select/Select';
import Tag from '@/components/elements/base/tag/Tag';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';

import { recentOrders } from '@/data/orders';

//let PageSize = 12;

const OrdersGrid = () => {
  //Ref for CSS Transition
  const nodeRef = React.useRef(null);

  //Data and filter states
  const [filters, setFilters] = useState({
    query: '',
    minAmount: Number.NEGATIVE_INFINITY,
    page: 1,
    pageSize: 12,
  });
  const [filteredList, setFilteredList] = useState(recentOrders);
  const [totalCount, setTotalCount] = useState(recentOrders.length);

  useEffect(() => {
    const filtered = recentOrders
      .filter((order) => {
        return order.amount >= filters.minAmount;
      })
      .filter((order) => {
        if (!filters.query) return true;
        const queryRegex = new RegExp(filters.query, 'i');
        return (
          order.id.toString().match(queryRegex) ||
          order.date.toString().match(queryRegex) ||
          order.progress.statusText.toString().match(queryRegex) ||
          order.customer.name.match(queryRegex)
        );
      });

    const paginated = filtered.slice(
      (filters.page - 1) * filters.pageSize,
      filters.page * filters.pageSize,
    );
    setFilteredList(paginated);
    setTotalCount(filtered.length);
  }, [filters]);

  //Handle page change
  const handlePageChange = (page: number) => {
    setFilters({ ...filters, page });
  };
  //Filter by amount
  const handleAmountChange = (event: any) => {
    const selectedAmount =
      Number(event.target.value) || Number.NEGATIVE_INFINITY;

    setFilters({ ...filters, minAmount: selectedAmount, page: 1 });
  };
  //Filter by text
  const handleSearch = (event: any) => {
    const query = event.target.value;
    setFilters({ ...filters, query, page: 1 });
  };
  //Handle Page size
  const handlePageSizeChange = (event: any) => {
    const pageSize = Number(event.target.value) || 12;
    setFilters({ ...filters, pageSize, page: 1 });
  };
  //Generate status color
  const getStatusColor = (
    statusText:
      | 'In progress'
      | 'Needs info'
      | 'Has issues'
      | 'Cancelled'
      | 'Complete',
  ) => {
    switch (statusText) {
      case 'In progress':
        return 'success';
      case 'Needs info':
        return 'warning';
      case 'Has issues':
        return 'danger';
      case 'Cancelled':
        return 'muted';
      case 'Complete':
        return 'muted';
      default:
        return undefined;
    }
  };
  return (
    <Layout title="Orders Grid" color="muted">
      <main id="grid-wrapper">
        <div className="mb-6 flex flex-col justify-between md:flex-row md:items-center">
          <div className="mb-5 flex flex-wrap items-center gap-3 md:mb-0 md:flex-nowrap">
            <div className="w-full md:w-auto">
              <Select
                color="contrast"
                name="size"
                options={[
                  {
                    value: '',
                    label: 'Filter by amount (USD)',
                  },
                  {
                    value: '50',
                    label: 'More than $50.00 USD',
                  },
                  {
                    value: '100',
                    label: 'More than $100.00 USD',
                  },
                  {
                    value: '250',
                    label: 'More than $250.00 USD',
                  },
                  {
                    value: '500',
                    label: 'More than $500.00 USD',
                  },
                  {
                    value: '1000',
                    label: 'More than $1000.00 USD',
                  },
                ]}
                onChange={handleAmountChange}
              />
            </div>
            <div className="relative w-full md:w-auto">
              <Input
                icon="lucide:list-filter"
                color="contrast"
                type="text"
                name="search"
                placeholder="Filter orders..."
                value={filters.query}
                onChange={handleSearch}
              />
              {filters.query.length > 0 ? (
                <button
                  type="button"
                  className="absolute end-1 top-1 flex h-8 w-8 items-center justify-center text-muted-400 transition-colors duration-300 hover:text-muted-700 dark:text-muted-100"
                  onClick={() => {
                    setFilters({ ...filters, query: '', page: 1 });
                  }}
                >
                  <Icon icon="lucide:x" className="h-4 w-4" />
                </button>
              ) : (
                ''
              )}
            </div>
            <div className="w-full md:w-auto">
              <Select
                color="contrast"
                name="pageSize"
                value={filters.pageSize}
                options={[
                  {
                    value: '12',
                    label: '12 per page',
                  },
                  {
                    value: '25',
                    label: '25 per page',
                  },
                  {
                    value: '50',
                    label: '50 per page',
                  },
                  {
                    value: '100',
                    label: '100 per page',
                  },
                ]}
                onChange={handlePageSizeChange}
              />
            </div>
          </div>
          <div className="relative">
            <Pagination
              buttonSize="sm"
              buttonShape="full"
              currentPage={filters.page}
              totalCount={totalCount}
              pageSize={filters.pageSize}
              onPageChange={(page) => handlePageChange(page)}
            />
          </div>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12">
            <div className="relative">
              {filteredList.length === 0 ? (
                <div className="col-span-1 pt-8 text-center !transition-none md:col-span-3">
                  <Image
                    width={540}
                    height={303}
                    src="/img/illustrations/placeholders/orders-placeholder.svg"
                    alt=""
                    className="mx-auto block md:max-w-sm"
                  />
                  <h3 className="mb-2 font-sans text-2xl font-medium leading-snug text-muted-800 dark:text-muted-100">
                    Nothing Found
                  </h3>
                  <p className="mx-auto mb-4 text-base text-muted-500 md:max-w-lg">
                    Looks like there are no orders matching your search
                    criteria. Try again with different keywords and filters.
                  </p>
                </div>
              ) : (
                ''
              )}
              <TransitionGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredList.length > 0
                  ? filteredList.map((order, index) => (
                      <CSSTransition
                        key={index}
                        nodeRef={nodeRef}
                        timeout={500}
                        classNames={{
                          appear: 'opacity-0',
                          appearActive:
                            'transition-opacity duration-300 opacity-100',
                          enter: 'opacity-0',
                          enterActive:
                            'transition-opacity duration-300 opacity-100',
                          // exit: "opacity-100",  // this breaks the exit transition
                          exitActive:
                            'transition-opacity duration-200 opacity-0',
                        }}
                      >
                        <div className="w-full">
                          <Card
                            color="contrast"
                            shadow="hover"
                            className="group/card"
                          >
                            <div className="flex items-center gap-2 border-b border-muted-200 px-4 py-3 dark:border-muted-800">
                              <IconBox
                                icon="ph:storefront-duotone"
                                shape="straight"
                                mask="blob"
                                color="muted"
                                variant="pastel"
                                size="sm"
                              />
                              <div>
                                <p className="text-sm font-medium text-muted-700 dark:text-muted-200">
                                  Order #{order.id}
                                </p>
                                <p className="text-xs text-muted-400">
                                  Ordered on {order.date}
                                </p>
                              </div>
                              <div className="ms-auto">
                                <Tag
                                  color={getStatusColor(
                                    order.progress.statusText,
                                  )}
                                  variant="pastel"
                                  shape="full"
                                  className="-me-1 scale-90 font-semibold"
                                >
                                  {order.progress.statusText}
                                </Tag>
                              </div>
                            </div>
                            <div className="flex gap-4 p-4">
                              <Avatar size="xxs" src={order.customer.avatar} />
                              <div className="grow">
                                <p className="mb-1 text-xs text-muted-400">
                                  This order was placed by
                                </p>
                                <p className="flex items-center space-x-1 text-sm text-muted-600 dark:text-muted-500">
                                  <span>{order.customer.name}</span>
                                  <span>for</span>
                                  <span>
                                    <span className="font-semibold text-muted-800 dark:text-muted-100">
                                      ${order.amount}
                                    </span>{' '}
                                    USD.
                                  </span>
                                </p>

                                <div className="mt-2 flex items-center justify-between">
                                  <div>
                                    <p className="text-sm text-muted-400">
                                      {order.products.length} Product
                                      {order.products.length > 1 ? 's' : ''}
                                    </p>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {order.products
                                      .slice(0, 3)
                                      .map((product, i) => (
                                        <a key={i} className="block" href="#">
                                          <Tooltip
                                            content={product.name}
                                            position="top"
                                          >
                                            <Avatar
                                              size="xxs"
                                              src={product.image}
                                              alt="product image"
                                            />
                                          </Tooltip>
                                        </a>
                                      ))}

                                    {order.products.length > 3 && (
                                      <Avatar
                                        size="xxs"
                                        text={`+${order.products.length - 3}`}
                                      />
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="rouned-b-lg flex items-center justify-between bg-muted-50/50 px-4 py-3 dark:bg-muted-950/70">
                              <div className="flex max-w-[180px] grow items-center gap-3">
                                <Progress
                                  size="xs"
                                  value={order.progress.percentage}
                                />
                                <span className="text-xs font-medium text-muted-800 dark:text-muted-100">
                                  {order.progress.percentage}%
                                </span>
                              </div>
                              <div>
                                <ButtonLink
                                  href="#"
                                  size="sm"
                                  variant="pastel"
                                  color="muted"
                                >
                                  Details
                                </ButtonLink>
                              </div>
                            </div>
                          </Card>
                        </div>
                      </CSSTransition>
                    ))
                  : ''}
              </TransitionGroup>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default OrdersGrid;
