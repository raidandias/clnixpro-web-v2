import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import Input from '@/components/elements/form/input/Input';
import Pagination from '@/components/elements/base/pagination/Pagination';
import Select from '@/components/elements/form/select/Select';
import Tag from '@/components/elements/base/tag/Tag';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

import { properties } from '@/data/properties';

const EstateGrid = () => {
  //Ref for CSS Transition
  const nodeRef = React.useRef(null);

  //Data and filter states
  const [filters, setFilters] = useState({
    query: '',
    surface: 50,
    page: 1,
    pageSize: 12,
  });
  const [filteredList, setFilteredList] = useState(properties);
  const [totalCount, setTotalCount] = useState(properties.length);

  useEffect(() => {
    const filtered = properties
      .filter((property) => {
        return Number(property.surface) >= filters.surface;
      })
      .filter((property) => {
        if (!filters.query) return true;
        const queryRegex = new RegExp(filters.query, 'i');
        return (
          property.title.toString().match(queryRegex) ||
          property.address.toString().match(queryRegex)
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
  //Filter by surface
  const handleSurfaceChange = (event: any) => {
    const selectedSurface =
      Number(event.target.value) || Number.NEGATIVE_INFINITY;

    setFilters({ ...filters, surface: selectedSurface, page: 1 });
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
  return (
    <Layout title="Properties Grid" color="muted">
      <main id="grid-wrapper">
        <div className="grid grid-cols-12 gap-4">
          <div className="order-2 col-span-12 lg:order-1 lg:col-span-9 ltablet:order-1 ltablet:col-span-8">
            <div className="relative">
              {filteredList.length === 0 ? (
                <div className="col-span-1 pt-8 text-center !transition-none md:col-span-3">
                  <Image
                    width={540}
                    height={303}
                    src="/img/illustrations/placeholders/estate-placeholder.svg"
                    alt=""
                    className="mx-auto block md:max-w-sm"
                  />
                  <h3 className="mb-2 font-sans text-2xl font-medium leading-snug text-muted-800 dark:text-muted-100">
                    Nothing Found
                  </h3>
                  <p className="mx-auto mb-4 text-base text-muted-500 md:max-w-lg">
                    Looks like there are no properties matching your search
                    criteria. Try again with different keywords and filters.
                  </p>
                </div>
              ) : (
                ''
              )}
              <div className="mb-6 flex items-center justify-between">
                <div>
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
                <div className="relative">
                  <Pagination
                    buttonSize="sm"
                    buttonShape="curved"
                    currentPage={filters.page}
                    totalCount={totalCount}
                    pageSize={filters.pageSize}
                    onPageChange={(page) => handlePageChange(page)}
                  />
                </div>
              </div>
              <TransitionGroup className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredList.length > 0
                  ? filteredList.map((property, index) => (
                      <CSSTransition
                        nodeRef={nodeRef}
                        key={index}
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
                            className="group/card overflow-hidden"
                          >
                            <div className="p-4">
                              <div className="relative flex h-40 items-center justify-center rounded-lg bg-muted-100 dark:bg-muted-900/70">
                                <Image
                                  src={property.image}
                                  className="w-full max-w-[200px] transition-transform duration-200 group-hover/card:scale-105"
                                  alt=""
                                  width={800}
                                  height={600}
                                />
                                <div className="absolute start-3 top-3">
                                  <Tag shape="full">{property.surface} m²</Tag>
                                </div>
                              </div>
                            </div>
                            <div className="px-4 pb-4">
                              <p className="text-sm font-medium tracking-wide text-muted-700 dark:text-muted-100">
                                {property.title}
                              </p>
                              <p className="text-xs text-muted-400">
                                {property.address} • {property.age} years old
                              </p>
                            </div>
                            <div className="flex px-4 pb-4 text-muted-700">
                              <div className="inline-flex flex-1 items-center gap-2">
                                <Icon
                                  icon="solar:bed-broken"
                                  className="h-6 w-6 text-muted-400"
                                />
                                <p className="flex gap-1 text-sm text-muted-700 dark:text-muted-300">
                                  <span className="font-bold text-muted-900">
                                    {property.amenities.bedrooms}
                                  </span>
                                  <span>Bedrooms</span>
                                </p>
                              </div>
                              <div className="inline-flex flex-1 items-center gap-2">
                                <Icon
                                  icon="solar:bath-broken"
                                  className="h-6 w-6 text-muted-400"
                                />
                                <p className="flex gap-1 text-sm text-muted-700 dark:text-muted-300">
                                  <span className="font-bold text-muted-900">
                                    {property.amenities.bathrooms}
                                  </span>
                                  <span>Bathrooms</span>
                                </p>
                              </div>
                            </div>
                            <div className="border-t border-muted-200 bg-muted-50/50 px-4 py-3 dark:border-muted-800 dark:bg-muted-950/70">
                              <div className="flex items-center gap-2 pt-1">
                                <Avatar src={property.agent.photo} size="xxs" />
                                <div>
                                  <p className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-200">
                                    {property.agent.name}
                                  </p>
                                  <p className="text-xs text-muted-400">
                                    {property.agent.phoneNumber}
                                  </p>
                                </div>
                                <div className="ms-auto">
                                  <ButtonLink
                                    href="#"
                                    size="sm"
                                    variant="pastel"
                                    color="primary"
                                  >
                                    Details
                                  </ButtonLink>
                                </div>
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
          <div className="order-1 col-span-12 lg:order-2 lg:col-span-3 ltablet:order-2 ltablet:col-span-4">
            <div className="flex flex-col gap-4">
              <div>
                <Select
                  color="contrast"
                  name="size"
                  options={[
                    {
                      value: '',
                      label: 'Filter by surface (m²)',
                    },
                    {
                      value: '50',
                      label: 'Greater than 50 m²',
                    },
                    {
                      value: '100',
                      label: 'Greater than 100 m²',
                    },
                    {
                      value: '150',
                      label: 'Greater than 150 m²',
                    },
                    {
                      value: '200',
                      label: 'Greater than 200 m²',
                    },
                    {
                      value: '250',
                      label: 'Greater than 250 m²',
                    },
                  ]}
                  value={filters.surface}
                  onChange={handleSurfaceChange}
                />
              </div>
              <div className="relative">
                <Input
                  icon="lucide:list-filter"
                  color="contrast"
                  type="text"
                  name="search"
                  placeholder="Filter properties..."
                  value={filters.query}
                  onChange={handleSearch}
                />
                {filters.query.length > 0 ? (
                  <button
                    type="button"
                    className="absolute end-1 top-1 flex h-8 w-8 items-center justify-center text-muted-400 transition-colors duration-300 hover:text-muted-700 dark:text-muted-100"
                    onClick={() => {
                      setFilters({ ...filters, query: '' });
                      setFilteredList(properties);
                    }}
                  >
                    <Icon icon="lucide:x" className="h-4 w-4" />
                  </button>
                ) : (
                  ''
                )}
              </div>
              <Card color="contrast" className="p-4 md:p-6">
                <div className="mb-4 flex items-center">
                  <h3 className="font-sans text-xs  font-normal uppercase text-muted-500 dark:text-muted-400">
                    More Filters
                  </h3>
                </div>
                <div>
                  <ul className="space-y-4 pb-2">
                    <li>
                      <ToggleSwitch
                        id="switch-rental"
                        label="Rental"
                        sublabel="Show rental properties"
                        color="primary"
                        defaultChecked
                      />
                    </li>
                    <li>
                      <ToggleSwitch
                        id="switch-sales"
                        label="Sales"
                        sublabel="Show properties for sale"
                        color="primary"
                        defaultChecked
                      />
                    </li>
                    <li>
                      <hr className="my-7 border-t border-muted-200 dark:border-muted-800" />
                    </li>
                    <li>
                      <ToggleSwitch
                        id="switch-agencies"
                        label="Agencies"
                        sublabel="Show agency offers"
                        color="primary"
                        defaultChecked
                      />
                    </li>
                    <li>
                      <ToggleSwitch
                        id="switch-individuals"
                        label="Individuals"
                        sublabel="Show individual offers"
                        color="primary"
                        defaultChecked
                      />
                    </li>
                  </ul>
                </div>
              </Card>
              <Card color="contrast" className="p-4 md:p-6">
                <div className="mb-4 flex items-center">
                  <h3 className="font-sans text-base font-semibold text-muted-800 dark:text-muted-100">
                    Need Help?
                  </h3>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-muted-500 dark:text-muted-400">
                    Do you think that you could use some help? Reach out to one
                    of our agents to make an appointement for an online demo or
                    a consulting session.
                  </p>
                </div>
                <div>
                  <ButtonLink href="#" color="muted" className="w-full">
                    Contact an Agent
                  </ButtonLink>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default EstateGrid;
