import React, { type FC, useState, useEffect } from 'react';

import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';
import Table from '@/components/elements/base/table/Table';
import TH from '@/components/elements/base/table/TH';
import TD from '@/components/elements/base/table/TD';
import Pagination from '@/components/elements/base/pagination/Pagination';
import Select from '@/components/elements/form/select/Select';

import { tickets } from '@/data/tickets';

interface TicketsTableProps {
  title?: string;
  limit?: number;
  perPage?: number;
}

const TicketsTable: FC<TicketsTableProps> = ({
  title = 'Recent Tickets',
  limit = 10,
  perPage = 10,
}) => {
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: perPage,
  });
  const [paginatedList, setPaginatedList] = useState(tickets.slice(0, limit));
  const [totalCount, setTotalCount] = useState(tickets.slice(0, limit).length);
  //State effects
  useEffect(() => {
    const filtered = tickets;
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
  return (
    <div className="w-full">
      <Card shape="smooth" color="contrast" className="overflow-x-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
            {title}
          </h3>
          <div className="flex">
            <Button
              color="primary"
              size="sm"
              className="!h-9 !min-w-[64px] !rounded-e-none"
            >
              All
            </Button>
            <Button size="sm" className="!h-9 !min-w-[64px] !rounded-s-none">
              Open
            </Button>
          </div>
        </div>
        <Table className="font-sans">
          <thead>
            <tr>
              <TH>Number</TH>
              <TH>Title</TH>
              <TH>Status</TH>
              <TH>Priority</TH>
              <TH className="min-w-[180px]">Customer</TH>
              <TH>Date</TH>
              <TH className="ltablet:hidden">Assignees</TH>
              <TH>Action</TH>
            </tr>
          </thead>
          <tbody>
            {paginatedList.map((ticket, index) => (
              <tr
                key={index}
                className="transition-colors duration-300 hover:bg-muted-50 dark:hover:bg-muted-900"
              >
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  {ticket.number}
                </TD>
                <TD className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  <span className="line-clamp-1">{ticket.title}</span>
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  <Tag color={ticket.status === 'open' ? 'default' : 'muted'}>
                    {ticket.status}
                  </Tag>
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-2 rounded-full
                      ${
                        ticket.priority === 'low' && ticket.status === 'open'
                          ? 'bg-success-500'
                          : ''
                      }
                      ${
                        ticket.priority === 'normal' && ticket.status === 'open'
                          ? 'bg-yellow-400'
                          : ''
                      }
                      ${
                        ticket.priority === 'high' && ticket.status === 'open'
                          ? 'bg-danger-500'
                          : ''
                      }
                      ${
                        ticket.status === 'closed'
                          ? 'bg-muted-200 dark:bg-muted-800'
                          : ''
                      }
                    `}
                    ></div>
                    <span className="font-sans text-sm text-muted-500 dark:text-muted-400">
                      {ticket.priority}
                    </span>
                  </div>
                </TD>
                <TD className="text-sm font-medium text-muted-800 dark:text-muted-100">
                  <div className="flex items-center gap-2">
                    <Avatar src={ticket.customer.avatar} size="xxs" />
                    <div className="font-sans">
                      <p className="text-sm leading-none text-muted-800 dark:text-muted-100">
                        {ticket.customer.name}
                      </p>
                      <span className="block text-xs text-muted-400">
                        {ticket.customer.email}
                      </span>
                    </div>
                  </div>
                </TD>
                <TD className="text-xs font-medium text-muted-500 dark:text-muted-400">
                  {ticket.date}
                </TD>
                <TD className="ltablet:hidden">
                  <div className="flex items-center">
                    {ticket.assignees.slice(0, 3).map((assignee, i) => (
                      <Avatar
                        key={i}
                        size="xxs"
                        overlaps
                        src={assignee.avatar}
                        alt="product image"
                      />
                    ))}

                    {ticket.assignees.length > 3 && (
                      <Avatar
                        overlaps
                        size="xxs"
                        text={`+${ticket.assignees.length - 3}`}
                      />
                    )}
                  </div>
                </TD>
                <TD className="text-sm font-medium text-muted-500 dark:text-muted-400">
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

export default TicketsTable;
