import React from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';
import IconButton from '@/components/elements/base/button-icon/IconButton';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import Tag from '@/components/elements/base/tag/Tag';

import CalendarWidget from '@/components/widgets/CalendarWidget';
import ProjectsTable from '@/components/widgets/ProjectsTable';
import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';

import ProjectsHeatmapChart from '@/components/charts/projects/ProjectsHeatmapChart';

const ProjectsDashboard = () => {
  return (
    <Layout title="Projects Dashboard" color="muted">
      <main id="projects-dashboard" className="flex w-full flex-col gap-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-8 ltablet:col-span-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <Card color="contrast" className="p-4 font-sans">
                <div className="mb-3 flex items-center gap-2">
                  <IconBox
                    icon="ph:suitcase-duotone"
                    color="primary"
                    variant="pastel"
                    size="sm"
                    shape="straight"
                    mask="blob"
                  />
                  <div>
                    <span className="block text-xs font-medium uppercase text-muted-500">
                      Active projects
                    </span>
                    <span className="block text-xs text-muted-400">
                      Other than closed
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between ps-2">
                  <p className="space-x-1 text-2xl font-medium text-muted-800 dark:text-muted-100">
                    <span>58</span>
                    <span className="text-sm font-normal text-muted-400">
                      projects
                    </span>
                  </p>
                  <Tag color="success" variant="pastel">
                    +4%
                  </Tag>
                </div>
              </Card>
              <Card color="contrast" className="p-4 font-sans">
                <div className="mb-3 flex items-center gap-2">
                  <IconBox
                    icon="ph:timer-duotone"
                    color="success"
                    variant="pastel"
                    size="sm"
                    shape="straight"
                    mask="blob"
                  />
                  <div>
                    <span className="block text-xs font-medium uppercase text-muted-500">
                      Worked hours
                    </span>
                    <span className="block text-xs text-muted-400">
                      Last 20 days
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between ps-2">
                  <p className="space-x-1 text-2xl font-medium text-muted-800 dark:text-muted-100">
                    <span>321.8</span>
                    <span className="text-sm font-normal text-muted-400">
                      hours
                    </span>
                  </p>
                  <Tag color="success" variant="pastel">
                    +7%
                  </Tag>
                </div>
              </Card>
              <Card color="contrast" className="p-4 font-sans">
                <div className="mb-3 flex items-center gap-2">
                  <IconBox
                    icon="ph:clipboard-duotone"
                    color="info"
                    variant="pastel"
                    size="sm"
                    shape="straight"
                    mask="blob"
                  />
                  <div>
                    <span className="block text-xs font-medium uppercase text-muted-500">
                      Completed tasks
                    </span>
                    <span className="block text-xs text-muted-400">
                      Last 20 days
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between ps-2">
                  <p className="space-x-1 text-2xl font-medium text-muted-800 dark:text-muted-100">
                    <span>479</span>
                    <span className="text-sm font-normal text-muted-400">
                      tasks
                    </span>
                  </p>
                  <Tag color="danger" variant="pastel">
                    -2%
                  </Tag>
                </div>
              </Card>
              <Card
                color="contrast"
                className="flex h-full flex-col p-6 font-sans md:col-span-3"
              >
                <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                  Task difficulty
                </h3>

                <div className="mb-2 flex flex-wrap items-center gap-y-4 md:gap-x-12">
                  <div className="w-1/2 font-sans md:w-auto">
                    <span className="block text-xs uppercase text-muted-400">
                      Easy
                    </span>
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      263
                    </p>
                  </div>
                  <div className="w-1/2 font-sans md:w-auto">
                    <span className="block text-xs uppercase text-muted-400">
                      Medium
                    </span>
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      328
                    </p>
                  </div>
                  <div className="w-1/2 font-sans md:w-auto">
                    <span className="block text-xs uppercase text-muted-400">
                      Difficult
                    </span>
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      171
                    </p>
                  </div>
                  <div className="w-1/2 font-sans md:w-auto">
                    <span className="block text-xs uppercase text-muted-400">
                      Complex
                    </span>
                    <p className="font-medium text-muted-800 dark:text-muted-100">
                      49
                    </p>
                  </div>
                </div>

                <div className="-ms-4 mt-auto">
                  <ProjectsHeatmapChart />
                </div>
              </Card>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <Card
              color="contrast"
              className="flex h-full flex-col p-6 font-sans"
            >
              <h3 className="mb-6 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Schedule
              </h3>
              <CalendarWidget />
              <div className="mt-4 flex flex-col gap-2 border-t border-muted-200 pt-4 dark:border-muted-800">
                <Link
                  href="#"
                  className="group flex items-center gap-2 rounded-lg p-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                >
                  <IconBox icon="ion:calendar-outline" size="sm" />
                  <div className="font-sans">
                    <p className="text-sm text-muted-400">
                      Tomorrow &bull; 9:30 am
                    </p>
                    <p className="text-sm">Team project review</p>
                  </div>
                  <div className="ms-auto opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <IconButton size="sm">
                      <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </Link>
                <Link
                  href="#"
                  className="group flex items-center gap-2 rounded-lg p-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                >
                  <IconBox icon="ion:calendar-outline" size="sm" />
                  <div className="font-sans">
                    <p className="text-sm text-muted-400">
                      Oct 31 &bull; 11:30 am
                    </p>
                    <p className="text-sm">Meeting with John</p>
                  </div>
                  <div className="ms-auto opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <IconButton size="sm">
                      <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </Link>
                <Link
                  href="#"
                  className="group flex items-center gap-2 rounded-lg p-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                >
                  <IconBox icon="ion:calendar-outline" size="sm" />
                  <div className="font-sans">
                    <p className="text-sm text-muted-400">
                      Nov 5 &bull; 1:30 pm
                    </p>
                    <p className="text-sm">UI/UX design review</p>
                  </div>
                  <div className="ms-auto opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <IconButton size="sm">
                      <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </Link>
                <Link
                  href="#"
                  className="group flex items-center gap-2 rounded-lg p-2 transition-colors duration-300 hover:bg-muted-100 dark:hover:bg-muted-800"
                >
                  <IconBox icon="ion:calendar-outline" size="sm" />
                  <div className="font-sans">
                    <p className="text-sm text-muted-400">
                      Nov 7 &bull; 10:30 am
                    </p>
                    <p className="text-sm">Presentation from QA team</p>
                  </div>
                  <div className="ms-auto opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <IconButton size="sm">
                      <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                    </IconButton>
                  </div>
                </Link>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-7 ltablet:col-span-7">
            <ProjectsTable />
          </div>

          <div className="col-span-12 lg:col-span-5 ltablet:col-span-5">
            <Card
              color="contrast"
              className="flex h-full flex-col p-6 font-sans"
            >
              <h3 className="mb-4 font-sans text-base font-medium leading-tight tracking-wider text-muted-800 dark:text-white">
                Statistics
              </h3>
              <p className="mb-6 font-sans text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. At ille
                pellit, qui permulcet sensum voluptate. Venit ad extremum.
              </p>

              <div className="mt-auto grid grid-cols-1 gap-4 md:grid-cols-2">
                <Card shape="smooth" color="contrast" className="p-6 font-sans">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-500/10 text-yellow-400 dark:bg-yellow-500/20">
                      <Icon icon="lucide:crown" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Average budget
                    </span>
                  </div>
                  <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                    $15,379
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-success-500">+6%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
                <Card shape="smooth" color="contrast" className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-danger-500/10 text-danger-500 dark:bg-danger-500/20">
                      <Icon icon="lucide:file-warning" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Overdue tasks
                    </span>
                  </div>
                  <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                    112
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-success-500">+17%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
                <Card shape="smooth" color="contrast" className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-info-500/10 text-info-500 dark:bg-info-500/20">
                      <Icon icon="lucide:thumbs-up" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Approvals
                    </span>
                  </div>
                  <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                    291
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-danger-500">-3%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
                <Card shape="smooth" color="contrast" className="p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-success-500/10 text-success-500 dark:bg-success-500/20">
                      <Icon icon="lucide:check" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-muted-500">
                      Closures
                    </span>
                  </div>
                  <span className="mt-4 block text-3xl font-medium text-muted-800 dark:text-muted-100">
                    39
                  </span>
                  <div className="mt-3 flex gap-1 text-xs font-medium">
                    <span className="text-success-500">+11%</span>
                    <span className="text-muted-500 dark:text-muted-400">
                      last 20 days
                    </span>
                  </div>
                </Card>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <ListWidget title="Team">
              <ListWidgetItem
                title="Andrew Higgins"
                text="Software Engineer"
                avatar="/img/avatars/6.svg"
                href="#"
              />
              <ListWidgetItem
                title="Mary Spitz"
                text="Product Manager"
                avatar="/img/avatars/22.svg"
                href="#"
              />
              <ListWidgetItem
                title="Maggie Williams"
                text="Project Manager"
                avatar="/img/avatars/9.svg"
                href="#"
              />
              <ListWidgetItem
                title="Lana Belgard"
                text="Web Developer"
                avatar="/img/avatars/12.svg"
                href="#"
              />
              <ListWidgetItem
                title="Mike Delano"
                text="Backend Developer"
                avatar="/img/avatars/17.svg"
                href="#"
              />
            </ListWidget>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <ListWidget title="Customers">
              <ListWidgetItem
                title="Airbnb"
                text="Travel / Housing"
                avatar="/img/logo/companies/airbnb.svg"
                href="#"
              />
              <ListWidgetItem
                title="Atlaasian"
                text="Software"
                avatar="/img/logo/companies/atlassian.svg"
                href="#"
              />
              <ListWidgetItem
                title="Google"
                text="Technology"
                avatar="/img/logo/companies/google.svg"
                href="#"
              />
              <ListWidgetItem
                title="Hubspot"
                text="CRM"
                avatar="/img/logo/companies/hubspot.svg"
                href="#"
              />
              <ListWidgetItem
                title="Gitlab"
                text="Code hosting"
                avatar="/img/logo/companies/gitlab.svg"
                href="#"
              />
            </ListWidget>
          </div>

          <div className="col-span-12 lg:col-span-4 ltablet:col-span-4">
            <ListWidget title="Topics">
              <ListWidgetItem
                href="#"
                title="Healthcare"
                text="5 projects"
                avatar={
                  <IconBox
                    icon="ph:first-aid-duotone"
                    size="sm"
                    variant="pastel"
                    color="danger"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Logistics"
                text="9 projects"
                avatar={
                  <IconBox
                    icon="ph:boat-duotone"
                    size="sm"
                    variant="pastel"
                    color="success"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Banking"
                text="4 projects"
                avatar={
                  <IconBox
                    icon="ph:bank-duotone"
                    size="sm"
                    variant="pastel"
                    color="info"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Accounting"
                text="2 projects"
                avatar={
                  <IconBox
                    icon="ph:calculator-duotone"
                    size="sm"
                    variant="pastel"
                    color="warning"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Travel"
                text="3 projects"
                avatar={
                  <IconBox
                    icon="ph:tipi-duotone"
                    size="sm"
                    variant="pastel"
                    color="primary"
                  />
                }
              />
            </ListWidget>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ProjectsDashboard;
