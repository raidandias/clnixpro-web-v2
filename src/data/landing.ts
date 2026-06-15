export const layouts = [
  {
    name: 'sidebar-panel',
    title: 'Sidebar panel',
    text: 'The sidebar layout is a double sided navigation layout. It has a sidebar with a list of menu icons and a subsidebar with a list of menu and submenu links. A suitable choice for larger dashboards and admin areas.',
    img: '/img/apps/sidebar-panel-layout-master.png',
    imgDark: '/img/apps/sidebar-panel-layout-master-dark.png',
  },
  {
    name: 'sidebar-collapse',
    title: 'Sidebar Collapse',
    text: 'The sidebar collapse layout consists into a single sidebar that can be folded or expanded. When folded, it only shows the icons of the menu items. A suitable choice for larger dashboards and admin areas.',
    img: '/img/apps/collapse-layout-master.png',
    imgDark: '/img/apps/collapse-layout-master-dark.png',
  },
  {
    name: 'sidedock',
    title: 'Sidedock',
    text: 'The sidedock layout consists in two sidebar elements as well, one folded and the other expanded. It provides only single menu links and is better suited for smaller applications and admin areas.',
    img: '/img/apps/sidedock-layout-master.png',
    imgDark: '/img/apps/sidedock-layout-master-dark.png',
  },
  {
    name: 'sidebar-panel-float',
    title: 'Sidebar panel float',
    text: 'The sidebar float layout is a double sided navigation. It has a floating sidebar with and a subsidebar with a list of menu and submenu links. A suitable choice for larger dashboards and admin areas.',
    img: '/img/apps/sidebar-panel-float-layout-master.png',
    imgDark: '/img/apps/sidebar-panel-float-layout-master-dark.png',
  },
  {
    name: 'sideblock',
    title: 'Sideblock',
    text: 'The sideblock layout is a single sidebar layout. The sidebar supports single menu links as well as menu and submenu links. A good choice for medium and large sized applications.',
    img: '/img/apps/sideblock-layout-master.png',
    imgDark: '/img/apps/sideblock-layout-master-dark.png',
  },
  {
    name: 'top-navigation',
    title: 'Top navigation',
    text: 'The top navigation layout offers an horizontal navigation bar at the top of the page. It supports single menu links as well as dropdown submenu links. A good choice for small and medium applications.',
    img: '/img/apps/topnav-layout-master.png',
    imgDark: '/img/apps/topnav-layout-master-dark.png',
  },
];

export const code = `
import React, { FC } from "react";

import Avatar from "@/components/elements/base/avatar/Avatar";
import Button from "@/components/elements/base/button/Button";
import Card from "@/components/elements/base/card/Card";

interface ProfileCardProps {
  picture?: string;
  name?: string;
  role?: string;
  bio?: string;
  stats?: {
    projects: number;
    friends: number;
    posts: number;
  }
}

const ProfileCard: FC<ProfileCardProps> = ({ picture, name, role, bio, stats }) => {
  return (
    <Card
      color="contrast"
      shadow="flat"
      className="flex w-full p-6"
    >
      <div
        className="flex w-full flex-col space-y-4"
      >
        <div className="mx-auto w-24">
          <Avatar src="/img/avatars/15.svg" shape="rounded" size="xl" />
        </div>
        <div className="text-center">
          <h3 className="text-lg font-semibold text-muted-800 dark:text-muted-100">
            Josh Meyers
          </h3>
          <p className="font-sans text-xs text-muted-400">UI/UX Designer</p>
        </div>
      </div>
      <div
        className="mt-4 space-y-6"
      >
        <p
          className="text-muted-500"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ego vero
          isti, inquam, permitto nullus est igitur.
        </p>
        <div className="mb-8 flex divide-x divide-muted-200 font-sans dark:divide-muted-800">
          <div
            className="flex flex-1 flex-col text-center"
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              15
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Projects
            </span>
          </div>
          <div
            className="flex flex-1 flex-col text-center"
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              321
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Friends
            </span>
          </div>
          <div
            className="flex flex-1 flex-col text-center"
          >
            <span className="block text-lg font-medium text-muted-700 dark:text-muted-200">
              78
            </span>
            <span className="block text-xs font-medium uppercase text-muted-400">
              Posts
            </span>
          </div>
        </div>
        <div
          className="flex"
        >
          <div className="hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/10">
              <Avatar
                size="xxs"
                src="https://vuero.cssninja.io/images/icons/stacks/sketch.svg"
              />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/10">
              <Avatar
                size="xxs"
                src="https://vuero.cssninja.io/images/icons/stacks/illustrator.svg"
              />
            </div>
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-500 dark:bg-orange-500/10">
              <Avatar
                size="xxs"
                src="https://vuero.cssninja.io/images/icons/stacks/photoshop.svg"
              />
            </div>
          </div>
          <div>
            <Button
              color="primary"
              shape="straight"
              className="w-full"
            >
              View Profile
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default LandingThemedCard;
`;

export const MarqueeOne = [
  {
    name: 'Audio Library',
    screenshotLight: '/img/screenshots/content-audio-library.png',
    screenshotDark: '/img/screenshots/content-audio-library-dark.png',
  },
  {
    name: 'Billing',
    screenshotLight: '/img/screenshots/content-support-billing.png',
    screenshotDark: '/img/screenshots/content-support-billing-dark.png',
  },
  {
    name: 'Stories',
    screenshotLight: '/img/screenshots/content-stories.png',
    screenshotDark: '/img/screenshots/content-stories-dark.png',
  },
  {
    name: 'Post grid',
    screenshotLight: '/img/screenshots/content-posts.png',
    screenshotDark: '/img/screenshots/content-posts-dark.png',
  },
  {
    name: 'UI widgets',
    screenshotLight: '/img/screenshots/dashboard-widgets-ui.png',
    screenshotDark: '/img/screenshots/dashboard-widgets-ui-dark.png',
  },
  {
    name: 'E-Learning dashboard',
    screenshotLight: '/img/screenshots/dashboard-elearning.png',
    screenshotDark: '/img/screenshots/dashboard-elearning-dark.png',
  },
  {
    name: 'Finance dashboard',
    screenshotLight: '/img/screenshots/dashboard-finance.png',
    screenshotDark: '/img/screenshots/dashboard-finance-dark.png',
  },
  {
    name: 'Courses grid',
    screenshotLight: '/img/screenshots/content-grid-courses.png',
    screenshotDark: '/img/screenshots/content-grid-courses-dark.png',
  },
  {
    name: 'Course details',
    screenshotLight: '/img/screenshots/content-course-details.png',
    screenshotDark: '/img/screenshots/content-course-details-dark.png',
  },
];

export const MarqueeTwo = [
  {
    name: 'Data widgets',
    screenshotLight: '/img/screenshots/dashboard-widgets-data.png',
    screenshotDark: '/img/screenshots/dashboard-widgets-data-dark.png',
  },
  {
    name: 'E-Commerce dashboard',
    screenshotLight: '/img/screenshots/dashboard-ecommerce.png',
    screenshotDark: '/img/screenshots/dashboard-ecommerce-dark.png',
  },
  {
    name: 'Sales dashboard',
    screenshotLight: '/img/screenshots/dashboard-sales.png',
    screenshotDark: '/img/screenshots/dashboard-sales-dark.png',
  },
  {
    name: 'Events boards',
    screenshotLight: '/img/screenshots/content-events.png',
    screenshotDark: '/img/screenshots/content-events-dark.png',
  },
  {
    name: 'Invoice',
    screenshotLight: '/img/screenshots/content-invoice.png',
    screenshotDark: '/img/screenshots/content-invoice-dark.png',
  },
  {
    name: 'Project grid',
    screenshotLight: '/img/screenshots/content-project-grid.png',
    screenshotDark: '/img/screenshots/content-project-grid-dark.png',
  },
  {
    name: 'Task details',
    screenshotLight: '/img/screenshots/content-project-task-details.png',
    screenshotDark: '/img/screenshots/content-project-task-details-dark.png',
  },
  {
    name: 'Kanban board',
    screenshotLight: '/img/screenshots/content-crm-kanban.png',
    screenshotDark: '/img/screenshots/content-crm-kanban-dark.png',
  },
  {
    name: 'Properties grid',
    screenshotLight: '/img/screenshots/content-grid-estate.png',
    screenshotDark: '/img/screenshots/content-grid-estate-dark.png',
  },
];
