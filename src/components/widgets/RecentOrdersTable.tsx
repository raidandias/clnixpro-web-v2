import React, { type FC, useState, useEffect } from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import CircleChartWidget from './CircleChartWidget';
import Tag from '@/components/elements/base/tag/Tag';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';
import Tooltip from '@/components/elements/base/tooltips/Tooltip';
import Pagination from '@/components/elements/base/pagination/Pagination';
import Select from '@/components/elements/form/select/Select';

import { recentOrders } from '@/data/orders';

interface OrderTableProps {
  limit?: number;
}

const RecentOrdersTable: FC<OrderTableProps> = ({ limit = 10 }) => {
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 5,
  });
  const [paginatedList, setPaginatedList] = useState(
    recentOrders.slice(0, limit),
  );
  const [totalCount, setTotalCount] = useState(
    recentOrders.slice(0, limit).length,
  );
  //State effects
  useEffect(() => {
    const filtered = recentOrders;
    const paginated = filtered.slice(
      (pagination.page - 1) * pagination.pageSize,
      pagination.page * pagination.pageSize,
    );
    setPaginatedList(paginated);
    setTotalCount(filtered.length);
  }, [pagination]);
  //Handle page change
  const handlePageChange = (page: number) => {
    setPagination({ ...pagination, page });
  };
  //Handle Page size
  const handlePageSizeChange = (event: any) => {
    const pageSize = Number(event.target.value) || 12;
    setPagination({ ...pagination, pageSize, page: 1 });
  };
  const getTagColor = (
    statusText:
      | 'In progress'
      | 'Needs info'
      | 'Has issues'
      | 'Cancelled'
      | 'Complete',
  ): 'primary' | 'warning' | 'danger' | undefined => {
    switch (statusText) {
      case 'In progress':
        return 'primary';
        break;
      case 'Needs info':
        return 'warning';
        break;
      case 'Has issues':
        return 'danger';
        break;
      default:
        return undefined;
    }
  };
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-8">
        <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
          Recent Orders
        </h3>
        <Table>
          <thead>
            <tr>
              <TH className="min-w-[100px]">Order Id</TH>
              <TH className="min-w-[180px]">Customer</TH>
              <TH>Completed</TH>
              <TH className="min-w-[130px]">Date</TH>
              <TH>Products</TH>
              <TH>Status</TH>
              <TH>Actions</TH>
            </tr>
          </thead>
          <tbody>
            {paginatedList.map((order, index) => (
              <tr key={index}>
                <TD className="font-sans text-sm text-muted-400 dark:text-muted-500">
                  <span>{order.id}</span>
                </TD>
                <TD>
                  <a className="flex items-center gap-2">
                    <Avatar
                      size="xs"
                      src={order.customer.avatar}
                      alt="customer image"
                    />
                    <div className="font-sans text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                      <span>{order.customer.name}</span>
                    </div>
                  </a>
                </TD>
                <TD>
                  <CircleChartWidget
                    height={44}
                    width={44}
                    circlePercentage={order.progress.percentage}
                  >
                    <div className="font-sans text-xs font-bold text-muted-800 dark:text-muted-100">
                      <span className="">{order.progress.percentage}%</span>
                    </div>
                  </CircleChartWidget>
                </TD>
                <TD className="text-sm font-medium text-muted-400 dark:text-muted-500">
                  {order.date}
                </TD>
                <TD>
                  <div className="flex items-center gap-2">
                    {order.products.slice(0, 3).map((product, i) => (
                      <a key={i} className="block" href="#">
                        <Tooltip content={product.name} position="top">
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
                </TD>
                <TD>
                  <Tag
                    color={getTagColor(order.progress.statusText)}
                    shape="full"
                    variant="pastel"
                  >
                    {order.progress.statusText}
                  </Tag>
                </TD>
                <TD className="has-text-centered">
                  <ButtonLink href="#" size="sm">
                    Details
                  </ButtonLink>
                </TD>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
      <div className="mt-4 flex items-center justify-between gap-6">
        <div className="max-w-[180px]">
          <Select
            color="contrast"
            name="pageSize"
            value={pagination.pageSize}
            options={[
              {
                value: '5',
                label: '5 per page',
              },
              {
                value: '10',
                label: '10 per page',
              },
              {
                value: '15',
                label: '15 per page',
              },
              {
                value: '20',
                label: '20 per page',
              },
            ]}
            onChange={handlePageSizeChange}
          />
        </div>
        <div>
          <Pagination
            buttonSize="sm"
            currentPage={pagination.page}
            totalCount={totalCount}
            pageSize={pagination.pageSize}
            onPageChange={(page) => handlePageChange(page)}
          />
        </div>
      </div>
    </div>
  );
};

export default RecentOrdersTable;
