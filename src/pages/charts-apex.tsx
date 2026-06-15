import React from 'react';
import Image from 'next/image';

import Layout from '@/layouts/Default';
import Card from '@/components/elements/base/card/Card';

import AreaChart from '@/components/charts/apex/AreaChart';
import BarChart from '@/components/charts/apex/BarChart';
import BubbleChart from '@/components/charts/apex/BubbleChart';
import ColumnBarChart from '@/components/charts/apex/ColumnBarChart';
import DonutChart from '@/components/charts/apex/DonutChart';
import GaugeChart from '@/components/charts/apex/GaugeChart';
import HorizontalBarChart from '@/components/charts/apex/HorizontalBarChart';
import LineChart from '@/components/charts/apex/LineChart';
import MultipleBarChart from '@/components/charts/apex/MultipleBarChart';
import MultipleHorizontalBarChart from '@/components/charts/apex/MultipleHorizontalBarChart';
import MultipleRadialChart from '@/components/charts/apex/MultipleRadialChart';
import PieChart from '@/components/charts/apex/PieChart';
import RadarChart from '@/components/charts/apex/RadarChart';
import RadialChart from '@/components/charts/apex/RadialChart';
import RadialGaugeChart from '@/components/charts/apex/RadialGaugeChart';
import ScatterChart from '@/components/charts/apex/ScatterChart';
import SingleLineChart from '@/components/charts/apex/SingleLineChart';
import StackedBarChart from '@/components/charts/apex/StackedBarChart';
import StepLineChart from '@/components/charts/apex/StepLineChart';
import TimelineChart from '@/components/charts/apex/TimelineChart';

const ApexCharts = () => {
  return (
    <Layout title="Apex Charts" color="muted">
      <div id="demo-charts">
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
          <div className="w-full">
            <Card shape="smooth" color="contrast" className="p-4">
              <div className="chart-illustration">
                <Image
                  className="mx-auto mb-4"
                  width={205}
                  height={205}
                  src="/img/illustrations/apex.svg"
                  alt="Illustration"
                />
                <div className="pb-3 text-center">
                  <h4 className="font-sans text-base font-medium leading-tight text-muted-800 dark:text-muted-100">
                    Apex Charts
                  </h4>
                  <p className="text-sm text-muted-400">
                    Javascript charting library
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <AreaChart />
          <LineChart />
          <SingleLineChart />
          <StepLineChart />
          <BarChart />
          <MultipleBarChart />
          <StackedBarChart />
          <ColumnBarChart />
          <HorizontalBarChart />
          <MultipleHorizontalBarChart />
          <TimelineChart />
          <BubbleChart />
          <ScatterChart />
          <PieChart />
          <DonutChart />
          <RadialChart />
          <MultipleRadialChart />
          <RadialGaugeChart />
          <RadarChart />
          <GaugeChart />
        </section>
      </div>
    </Layout>
  );
};

export default ApexCharts;
