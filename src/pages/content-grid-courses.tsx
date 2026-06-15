import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import FsLightbox from 'fslightbox-react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ButtonLink from '@/components/elements/base/button-link/ButtonLink';
import Card from '@/components/elements/base/card/Card';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Input from '@/components/elements/form/input/Input';
import Pagination from '@/components/elements/base/pagination/Pagination';
import Radio from '@/components/elements/form/radio/Radio';
import Select from '@/components/elements/form/select/Select';
import Tag from '@/components/elements/base/tag/Tag';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';

import { courses } from '@/data/courses';

const CoursesGrid = () => {
  //Ref for CSS Transition
  const nodeRef = React.useRef(null);

  //Data and filter states
  const [filters, setFilters] = useState({
    query: '',
    rating: 1,
    page: 1,
    pageSize: 10,
  });
  const [filteredList, setFilteredList] = useState(courses);
  const [totalCount, setTotalCount] = useState(courses.length);

  useEffect(() => {
    const filtered = courses
      .filter((course) => {
        return Number(course.rating) >= filters.rating;
      })
      .filter((course) => {
        if (!filters.query) return true;
        const queryRegex = new RegExp(filters.query, 'i');
        return (
          course.title.toString().match(queryRegex) ||
          course.level?.toString().match(queryRegex) ||
          course.category?.toString().match(queryRegex) ||
          course.description.match(queryRegex)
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
  //Filter by rating
  const handleRatingChange = (event: any) => {
    const selectedRating =
      Number(event.target.value) || Number.NEGATIVE_INFINITY;

    setFilters({ ...filters, rating: selectedRating, page: 1 });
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

  //Lightbox
  const [courseLightbox, setCourseLightbox] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const courseImages = filteredList.map((course) => course.cover);

  //Get all categories and make new array without duplicates
  const categories = courses.map((course) => course.category);
  const categoriesFiltered = Array.from(new Set(categories));
  //Get all tools and make new array without duplicates
  const tools = courses.map((course) => course.tools);
  const toolsRaw = tools.flat();
  const toolsFiltered = Array.from(new Set(toolsRaw.map((a) => a?.name))).map(
    (name) => {
      return toolsRaw.find((a) => a?.name === name);
    },
  );
  return (
    <Layout title="Courses Grid" color="muted">
      <main id="grid-wrapper">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-4 ltablet:col-span-3">
            <div className="flex flex-col gap-4 lg:max-w-[360px]">
              <div>
                <Select
                  color="contrast"
                  name="size"
                  options={[
                    {
                      value: '1',
                      label: 'Filter by rating',
                    },
                    {
                      value: '2',
                      label: '2 stars - Mediocre',
                    },
                    {
                      value: '3',
                      label: '3 stars - Good',
                    },
                    {
                      value: '4',
                      label: '4 stars - Very Good',
                    },
                    {
                      value: '5',
                      label: '5 stars - Excellent',
                    },
                  ]}
                  onChange={handleRatingChange}
                />
              </div>
              <div className="relative">
                <Input
                  icon="lucide:list-filter"
                  color="contrast"
                  type="text"
                  name="search"
                  placeholder="Filter courses..."
                  value={filters.query}
                  onChange={handleSearch}
                />
                {filters.query.length > 0 ? (
                  <button
                    type="button"
                    className="absolute end-1 top-1 flex h-8 w-8 items-center justify-center text-muted-400 transition-colors duration-300 hover:text-muted-700 dark:text-muted-100"
                    onClick={() => {
                      setFilters({ ...filters, query: '' });
                      setFilteredList(courses);
                    }}
                  >
                    <Icon icon="lucide:x" className="h-4 w-4" />
                  </button>
                ) : (
                  ''
                )}
              </div>
              <Card
                color="contrast"
                className="hidden p-4 md:p-6 lg:block ltablet:block"
              >
                <div className="mb-6 flex items-center">
                  <h3 className="font-sans text-xs font-normal uppercase text-muted-500 dark:text-muted-400">
                    Filter by Category
                  </h3>
                </div>
                <div>
                  <ul className="space-y-4 pb-2">
                    <li>
                      <div>
                        <Radio
                          value={`all-category`}
                          label="All Categories"
                          name="categories"
                          color="primary"
                          defaultChecked
                        />
                      </div>
                    </li>
                    {categoriesFiltered.map((category, index) => (
                      <li key={index}>
                        <div>
                          <Radio
                            value={`${category}-category`}
                            label={category ? category : ''}
                            name="categories"
                            color="primary"
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
              <Card
                color="contrast"
                className="hidden p-4 md:p-6 lg:block ltablet:block"
              >
                <div className="mb-6 flex items-center">
                  <h3 className="font-sans text-xs font-normal uppercase text-muted-500 dark:text-muted-400">
                    Filter by Tool
                  </h3>
                </div>
                <div>
                  <ul className="space-y-1 pb-2">
                    {toolsFiltered.map((tool, index) => (
                      <li key={index}>
                        <div className="group/tool relative rounded-lg transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-900">
                          <input
                            type="checkbox"
                            name="tools"
                            id={tool?.name}
                            className="peer absolute start-0 top-0 h-full w-full cursor-pointer opacity-0"
                          />
                          <div className="flex w-full items-center gap-2 px-2 py-2.5 text-transparent peer-checked:[&>div]:!border-success-500 peer-checked:[&>div]:!bg-success-500  peer-checked:[&>div]:!text-white">
                            <Icon
                              icon={tool?.icon ? tool?.icon : ''}
                              className="h-5 w-5 text-muted-400 dark:text-muted-400"
                            />
                            <span className="text-sm text-muted-600 group-hover/tool:text-muted-800 dark:text-muted-400 dark:group-hover/tool:text-muted-100">
                              {tool?.name}
                            </span>
                            <div className="ms-auto flex h-5 w-5 items-center justify-center rounded-full border-2 border-muted-300 dark:border-muted-800">
                              <Icon icon="lucide:check" className="h-3 w-3" />
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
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
          <div className="col-span-12 lg:order-1 lg:col-span-8 ltablet:col-span-9">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <Select
                  color="contrast"
                  name="pageSize"
                  value={filters.pageSize}
                  options={[
                    {
                      value: '10',
                      label: '10 per page',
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
            <div className="relative">
              {filteredList.length === 0 ? (
                <div className="col-span-1 pt-8 text-center !transition-none md:col-span-3">
                  <Image
                    width={540}
                    height={303}
                    src="/img/illustrations/placeholders/course-placeholder.svg"
                    alt=""
                    className="mx-auto block md:max-w-sm"
                  />
                  <h3 className="mb-2 font-sans text-2xl font-medium leading-snug text-muted-800 dark:text-muted-100">
                    Nothing Found
                  </h3>
                  <p className="mx-auto mb-4 text-base text-muted-500 md:max-w-lg">
                    Looks like there are no courses matching your search
                    criteria. Try again with different keywords and filters.
                  </p>
                </div>
              ) : (
                ''
              )}
              <TransitionGroup className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {filteredList.length > 0
                  ? filteredList.map((course, index) => (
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
                        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
                          <Card
                            color="contrast"
                            shadow="hover"
                            className="group/course"
                          >
                            <div className="relative h-44 w-full px-4 pt-4">
                              <Image
                                className="h-full w-full cursor-pointer rounded-lg object-cover object-top"
                                src={course.cover}
                                height={750}
                                width={1260}
                                alt=""
                                onClick={() => {
                                  setImageIndex(index);
                                  setCourseLightbox(!courseLightbox);
                                }}
                              />
                              <div className="absolute start-5 top-7 -translate-y-2 opacity-0 transition-all duration-300 group-hover/course:translate-y-0 group-hover/course:opacity-100">
                                <Tag
                                  shape="full"
                                  shadow="default"
                                  className="scale-90 font-medium text-primary-500"
                                >
                                  {course.category}
                                </Tag>
                              </div>
                              <button
                                type="button"
                                className="group absolute inset-x-0 -bottom-8 z-0 mx-auto flex h-16 w-16 cursor-pointer items-center justify-center rounded-full bg-white dark:bg-muted-950"
                              >
                                <Link
                                  href="/content-course-details"
                                  className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-500 transition-colors duration-300 group-hover:bg-success-500"
                                >
                                  <Icon
                                    icon="mingcute:play-fill"
                                    className="h-5 w-5 text-white"
                                  />
                                </Link>
                              </button>
                            </div>
                            <div className="relative mt-10 space-y-1 px-4 font-sans">
                              <h3 className="line-clamp-1 text-base font-normal leading-snug text-muted-800 dark:text-muted-100">
                                {course.title}
                              </h3>
                              <p className="line-clamp-2 text-sm text-muted-500 dark:text-muted-400">
                                {course.description}
                              </p>
                            </div>
                            <div className="mt-4 flex items-center justify-between px-4 pb-4">
                              <div className="flex items-center gap-2">
                                <Avatar src={course.author.picture} size="xs" />
                                <div className="font-sans leading-none">
                                  <p className="text-sm text-muted-800 dark:text-muted-100">
                                    {course.author.name}
                                  </p>
                                  <p className="text-xs text-muted-400">
                                    {course.duration} duration
                                  </p>
                                </div>
                              </div>
                              <div>
                                <Tag shape="full" className="flex items-center">
                                  <span>Rating:</span>
                                  <Icon
                                    icon="uiw:star-on"
                                    className="h-3 w-3 text-yellow-400"
                                  />
                                  <span className="font-semibold">
                                    {course.rating?.toFixed(1)}
                                  </span>
                                </Tag>
                              </div>
                            </div>
                            <div className="flex items-center justify-between border-t border-muted-200 bg-muted-50/50 px-4 py-2 dark:border-muted-800 dark:bg-muted-950/70">
                              <div>
                                <Tag shape="full" className="capitalize">
                                  <span
                                    className={`block h-1.5 w-1.5 rounded-full
                                    ${
                                      course.level === 'beginner'
                                        ? 'bg-success-500'
                                        : ''
                                    }
                                    ${
                                      course.level === 'intermediate'
                                        ? 'bg-info-500'
                                        : ''
                                    }
                                    ${
                                      course.level === 'advanced'
                                        ? 'bg-warning-500'
                                        : ''
                                    }
                                  `}
                                  ></span>
                                  <span className="font-medium">
                                    {course.level}
                                  </span>
                                </Tag>
                              </div>
                              <div className="flex gap-2">
                                {course.tools?.map((tool, index) => (
                                  <ToolTip
                                    key={index}
                                    content={tool.name}
                                    position="top"
                                  >
                                    <IconBox icon={tool.icon} size="xs" />
                                  </ToolTip>
                                ))}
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
        <FsLightbox
          toggler={courseLightbox}
          sources={[courseImages[imageIndex]]}
        />
      </main>
    </Layout>
  );
};

export default CoursesGrid;
