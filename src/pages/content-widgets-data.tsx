import React from 'react';
import Image from 'next/image';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Button from '@/components/elements/base/button/Button';
import IconBox from '@/components/elements/base/iconbox/IconBox';
import IconButton from '@/components/elements/base/button-icon/IconButton';

import ActionWidget from '@/components/widgets/ActionWidget';
import CalendarWidget from '@/components/widgets/CalendarWidget';
import CircleChartWidget from '@/components/widgets/CircleChartWidget';
import CircleWidget from '@/components/widgets/CircleWidget';
import Dot from '@/components/widgets/Dot';
import ListWidget from '@/components/widgets/ListWidget';
import ListWidgetItem from '@/components/widgets/ListWidgetItem';
import ProfileWidget from '@/components/widgets/ProfileWidget';
import RecentOrdersTable from '@/components/widgets/RecentOrdersTable';

const ContentWidgets = () => {
  return (
    <Layout title="Data Widgets" color="muted">
      <main>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center">
            <h2 className="font-sans text-2xl font-light leading-[1.125] text-muted-800 dark:text-muted-100">
              Data Widgets
            </h2>
          </div>
        </div>

        <section className="-m-3 mb-0 flex flex-wrap">
          <div className=" w-full p-3 md:w-1/2 lg:w-1/3 ">
            <ListWidget title="Users">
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
          <div className=" w-full p-3 md:w-1/2 lg:w-1/3 ">
            <ListWidget title="Companies">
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
          <div className=" w-full p-3 md:w-1/2 lg:w-1/3 ">
            <ListWidget title="Topics">
              <ListWidgetItem
                href="#"
                title="Startups"
                text="179 posts"
                avatar={
                  <IconBox
                    icon="ph:rocket-duotone"
                    size="sm"
                    variant="pastel"
                    color="primary"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Equipment"
                text="110 posts"
                avatar={
                  <IconBox
                    icon="ph:mouse-duotone"
                    size="sm"
                    variant="pastel"
                    color="success"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Support"
                text="148 posts"
                avatar={
                  <IconBox
                    icon="ph:lifebuoy-duotone"
                    size="sm"
                    variant="pastel"
                    color="info"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Royalties"
                text="15 posts"
                avatar={
                  <IconBox
                    icon="ph:crown-duotone"
                    size="sm"
                    variant="pastel"
                    color="warning"
                  />
                }
              />
              <ListWidgetItem
                href="#"
                title="Experiments"
                text="61 posts"
                avatar={
                  <IconBox
                    icon="ph:flask-duotone"
                    size="sm"
                    variant="pastel"
                    color="danger"
                  />
                }
              />
            </ListWidget>
          </div>
          <div className=" w-full p-3 md:w-1/2 lg:w-1/3 ">
            <ListWidget title="Tickets">
              <ListWidgetItem
                href="#"
                title="[#223] Can't connect to account"
                text="Maya Piretti | 3 min ago"
                avatarSize="xs"
                avatar="/img/avatars/2.svg"
                itemAction={<Dot color="success" />}
              />
              <ListWidgetItem
                href="#"
                title="[#518] Upload problem"
                text="Melany Smith | 15 min ago"
                avatarSize="xs"
                avatar="/img/avatars/25.svg"
                itemAction={<Dot color="info" />}
              />
              <ListWidgetItem
                href="#"
                title="[#248] Invoices are not sent by email"
                text="Josh Meyers | 1 day ago"
                avatarSize="xs"
                avatar="/img/avatars/15.svg"
                itemAction={<Dot color="success" />}
              />
              <ListWidgetItem
                href="#"
                title="[#154] Uploads do not display"
                text="Kendra Wilson | 1 day ago"
                avatarSize="xs"
                avatar="/img/avatars/10.svg"
                itemAction={<Dot color="yellow" />}
              />
              <ListWidgetItem
                href="#"
                title="[#152] App crashes constantly"
                text="John Baxter | 2 days ago"
                avatarSize="xs"
                avatar="/img/avatars/11.svg"
                itemAction={<Dot color="danger" />}
              />
            </ListWidget>
          </div>

          <div className="flex w-full flex-col gap-4 p-3 md:w-1/2 lg:w-1/3">
            <CircleWidget
              icon={
                <IconBox
                  icon="ph:storefront-duotone"
                  color="primary"
                  variant="pastel"
                />
              }
              circleColor="primary"
              title="Sales Revenue"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit paramet decum circencet."
            />
            <CircleWidget
              icon={
                <Image
                  className="rounded-full bg-muted-100 dark:bg-muted-800"
                  src="/img/logo/companies/google.svg"
                  alt="company logo"
                  height={35}
                  width={35}
                />
              }
              circleColor="success"
              title="Traffic"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit paramet decum circencet."
            />
            <CircleWidget
              icon="90%"
              circlePercentage={90}
              title="Overview"
              circleColor="info"
              text="Lorem ipsum dolor sit amet, consectetur adipiscing elit paramet decum circencet."
            />
          </div>

          <div className=" w-full p-3 md:w-1/2 lg:w-1/3 ">
            <div className="border-fade-grey-2 flex flex-col gap-4 rounded-[.85rem] border bg-white p-8 dark:border-muted-800 dark:bg-muted-950">
              <CalendarWidget />
              <div className="calendar-widget-footer flex items-center gap-2 px-2">
                <IconButton color="primary">
                  <Icon icon="lucide:plus" className="h-4 w-4" />
                </IconButton>
                <span className="text-primary block text-[.9rem]">
                  Add reminder
                </span>
              </div>
            </div>
          </div>

          <div className="w-full p-3 md:w-1/2">
            <div className="rounded-lg border border-muted-200 bg-white p-6 dark:border-muted-800 dark:bg-muted-950">
              <h4 className="mb-6 font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                Statistics
              </h4>
              <div className="flex">
                <div className="flex w-1/3 flex-col items-center">
                  <CircleChartWidget
                    circleColor="green"
                    circlePercentage={58}
                    height={50}
                    width={50}
                  >
                    <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                      <span>58%</span>
                    </div>
                  </CircleChartWidget>
                  <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                    Efficiency
                  </span>
                </div>
                <div className="flex w-1/3 flex-col items-center">
                  <CircleChartWidget
                    circleColor="info"
                    circlePercentage={34}
                    height={50}
                    width={50}
                  >
                    <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                      <span>32%</span>
                    </div>
                  </CircleChartWidget>
                  <span className=" block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                    Engagment
                  </span>
                </div>
                <div className="flex w-1/3 flex-col items-center">
                  <CircleChartWidget
                    circlePercentage={82}
                    height={50}
                    width={50}
                  >
                    <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                      <span>82%</span>
                    </div>
                  </CircleChartWidget>

                  <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                    Performance
                  </span>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ad eos
                igitur converte te, quaeso. Recte, inquit, intellegis. Inde
                igitur, inquit, ordiendum est.
              </p>
            </div>
          </div>

          <div className="w-full p-3 md:w-1/2">
            <div className="rounded-lg border border-muted-200 bg-white p-6 dark:border-muted-800 dark:bg-muted-950">
              <h4 className="mb-6 font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                Statistics
              </h4>
              <div className="flex">
                <div className="flex w-1/3 flex-col items-center">
                  <CircleChartWidget
                    circleColor="yellow"
                    circlePercentage={58}
                    height={50}
                    width={50}
                  >
                    <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                      <span>58%</span>
                    </div>
                  </CircleChartWidget>
                  <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                    Steam valve
                  </span>
                </div>
                <div className="flex w-1/3 flex-col items-center">
                  <CircleChartWidget
                    circleColor="danger"
                    circlePercentage={34}
                    height={50}
                    width={50}
                  >
                    <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                      <span>32%</span>
                    </div>
                  </CircleChartWidget>
                  <span className="block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                    Pressure
                  </span>
                </div>
                <div className="flex w-1/3 flex-col  items-center">
                  <CircleChartWidget
                    circleColor="orange"
                    circlePercentage={82}
                    height={50}
                    width={50}
                  >
                    <div className="text-center text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                      <span>82%</span>
                    </div>
                  </CircleChartWidget>

                  <span className=" block py-2 text-[.8rem] font-medium text-muted-800 dark:text-muted-100">
                    Density
                  </span>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted-500 dark:text-muted-400">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ad eos
                igitur converte te, quaeso. Recte, inquit, intellegis. Inde
                igitur, inquit, ordiendum est.
              </p>
            </div>
          </div>

          <div className="w-full p-3">
            <RecentOrdersTable />
          </div>

          <div className="w-full p-3 md:w-1/2 lg:w-1/3">
            <ProfileWidget
              image="/img/avatars/24.svg"
              name="Anna Lopez"
              role="UI/UX Designer"
              stats={[
                { name: 'Followers', data: '15K' },
                { name: 'Following', data: '876' },
                { name: 'Tweets', data: '1231' },
              ]}
            />
          </div>
          <div className="w-full p-3 md:w-1/2 lg:w-1/3">
            <ProfileWidget
              image="/img/avatars/10.svg"
              name="Kendra Wilson"
              role="Web Developer"
              type="skewed"
              stats={[
                { name: 'Followers', data: '3K' },
                { name: 'Following', data: '119' },
                { name: 'Tweets', data: '1578' },
              ]}
            />
          </div>
          <div className="w-full p-3 md:w-1/2 lg:w-1/3">
            <ProfileWidget
              image="/img/avatars/15.svg"
              name="Josh Meyers"
              role="Software Engineer"
              type="inverted"
              stats={[
                { name: 'Followers', data: '43K' },
                { name: 'Following', data: '1.2K' },
                { name: 'Tweets', data: '2791' },
              ]}
            />
          </div>

          <div className="w-full p-3 md:w-1/2 lg:w-1/3">
            <ActionWidget
              image="/img/illustrations/characters-2.svg"
              title="Ready to start?"
              buttons={
                <div className="flex items-center justify-center gap-2">
                  <Button
                    color="primary"
                    variant="solid"
                    shadow="primary"
                    className="w-28"
                  >
                    Let&lsquo;s Go
                  </Button>
                  <Button className="w-28">More</Button>
                </div>
              }
            />
          </div>

          <div className="w-full p-3 md:w-1/2 lg:w-1/3">
            <ActionWidget
              image="/img/illustrations/characters-1.svg"
              title="Ready to start?"
              buttons={
                <div className="flex items-center justify-center gap-2">
                  <Button
                    color="primary"
                    variant="solid"
                    shadow="primary"
                    className="w-48"
                  >
                    Let&lsquo;s Go
                  </Button>
                </div>
              }
            />
          </div>

          <div className="w-full p-3 md:w-1/2 lg:w-1/3">
            <ActionWidget
              image="/img/illustrations/characters-3.svg"
              title="Ready to start?"
              buttons={
                <div className="flex items-center justify-center gap-2">
                  <Button
                    color="primary"
                    variant="solid"
                    shadow="primary"
                    className="w-28"
                  >
                    Let&lsquo;s Go
                  </Button>
                  <Button className="w-28">More</Button>
                </div>
              }
            />
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default ContentWidgets;
