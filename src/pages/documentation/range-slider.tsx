import React from 'react';
import Layout from '@/layouts/Default';
import DocContainer from '@/components/documentation/DocContainer';
import DocViewer from '@/components/documentation/DocViewer';
import DocProps from '@/components/documentation/DocProps';
import DocLink from '@/components/documentation/DocLink';
import DocNavigation from '@/components/documentation/DocNavigation';

import RangeSliderColors from '@/documentation/elements/range-slider/range-slider-colors';
import RangeSliderColorsExample from '@/documentation/elements/range-slider/range-slider-colors-example';
import RangeSliderLegend from '@/documentation/elements/range-slider/range-slider-legend';
import RangeSliderLegendExample from '@/documentation/elements/range-slider/range-slider-legend-example';
import RangeSliderRange from '@/documentation/elements/range-slider/range-slider-range';
import RangeSliderRangeExample from '@/documentation/elements/range-slider/range-slider-range-example';
import RangeSliderInvert from '@/documentation/elements/range-slider/range-slider-invert';
import RangeSliderInvertExample from '@/documentation/elements/range-slider/range-slider-invert-example';
import RangeSliderValuePrefix from '@/documentation/elements/range-slider/range-slider-value-prefix';
import RangeSliderValuePrefixExample from '@/documentation/elements/range-slider/range-slider-value-prefix-example';
import RangeSliderValueSuffix from '@/documentation/elements/range-slider/range-slider-value-suffix';
import RangeSliderValueSuffixExample from '@/documentation/elements/range-slider/range-slider-value-suffix-example';
import RangeSliderSteps from '@/documentation/elements/range-slider/range-slider-steps';
import RangeSliderStepsExample from '@/documentation/elements/range-slider/range-slider-steps-example';
import RangeSliderVertical from '@/documentation/elements/range-slider/range-slider-vertical';
import RangeSliderVerticalExample from '@/documentation/elements/range-slider/range-slider-vertical-example';
import Props from '@/documentation/elements/range-slider/range-slider-props';

const RangeSlider = () => {
  const breadcrumbItems = [
    {
      title: 'Documentation',
      href: '/documentation',
    },
    {
      title: 'Range Sliders',
      href: '#',
    },
  ];
  return (
    <Layout title="Range Slider" color="muted">
      <DocContainer title="Range Sliders" breadcrumbItems={breadcrumbItems}>
        <DocViewer
          title="Colors"
          code={RangeSliderColorsExample}
          type={{
            name: 'color',
            values: ['primary', 'info', 'success', 'warning', 'danger'],
            default: 'primary',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders are an awesome interactive form element that greatly
              improves the user experience. They allow users to select a value
              or range of values by moving the slider thumb. This range slider
              component is an implementation of the{' '}
              <DocLink href="https://github.com/zillow/react-slider/">
                React Slider
              </DocLink>{' '}
              plugin.
            </p>
          </div>
          <RangeSliderColors />
        </DocViewer>

        <DocViewer
          title="Legend"
          code={RangeSliderLegendExample}
          type={{
            name: 'legend',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders can show a legend referring to the <code>min</code>{' '}
              and <code>max</code> props. Simply add the <code>legend</code>{' '}
              prop to the range slider component.
            </p>
          </div>
          <RangeSliderLegend />
        </DocViewer>

        <DocViewer
          title="Custom range"
          code={RangeSliderRangeExample}
          type={{
            name: 'min / max',
            values: ['number'],
            default: '0 / 100',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders have their <code>min</code> and <code>max</code>{' '}
              values set to <code>0</code> and <code>100</code> by default. You
              can change these values to whatever you want.
            </p>
          </div>
          <RangeSliderRange />
        </DocViewer>

        <DocViewer
          title="Inverted"
          code={RangeSliderInvertExample}
          type={{
            name: 'invert',
            values: ['boolean'],
            default: 'false',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders have their direction inverted. Use the{' '}
              <code>invert</code> prop to invert the direction of the range
              slider.
            </p>
          </div>
          <RangeSliderInvert />
        </DocViewer>

        <DocViewer
          title="Legend prefix"
          code={RangeSliderValuePrefixExample}
          type={{
            name: 'valuePrefix',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders legend can have prefixes attached to values, if you
              want to add a currency symbol for example. Use the{' '}
              <code>valuePrefix</code> prop to add a prefix to the legend.
            </p>
          </div>
          <RangeSliderValuePrefix />
        </DocViewer>

        <DocViewer
          title="Legend suffix"
          code={RangeSliderValueSuffixExample}
          type={{
            name: 'valueSuffix',
            values: ['string'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders legend can have suffixes attached to values, if you
              want to add a currency symbol for example. Use the{' '}
              <code>valueSuffix</code> prop to add a prefix to the legend.
            </p>
          </div>
          <RangeSliderValueSuffix />
        </DocViewer>

        <DocViewer
          title="Slider steps"
          code={RangeSliderStepsExample}
          type={{
            name: 'steps',
            values: ['number[]'],
            default: 'undefined',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders legend can have differen value steps set. Use the{' '}
              <code>steps</code> prop to add some steps to the range slider
              component. Make sure the <code>min</code> and <code>max</code>{' '}
              props are set to reflect steps stucture.
            </p>
          </div>
          <RangeSliderSteps />
        </DocViewer>

        <DocViewer
          title="Vertical slider"
          code={RangeSliderVerticalExample}
          type={{
            name: 'orientation',
            values: ['horizontal', 'vertical'],
            default: 'horizontal',
          }}
        >
          <div className="mb-6">
            <p className="max-w-xl font-sans text-sm text-muted-500 dark:text-muted-400">
              Range sliders legend can have differen value steps set. Use the{' '}
              <code>steps</code> prop to add some steps to the range slider
              component. Make sure the <code>min</code> and <code>max</code>{' '}
              props are set to reflect steps stucture.
            </p>
          </div>
          <RangeSliderVertical />
        </DocViewer>

        <DocProps
          title="Props"
          subtitle="Contains all range slider props."
          props={Props}
        >
          <p className="text-sm text-muted-400">
            All <code>react-slider</code> props and API can be found on the
            official{' '}
            <DocLink href="https://zillow.github.io/react-slider/">
              documentation
            </DocLink>
          </p>
        </DocProps>

        <DocNavigation
          prevHref="/documentation/toggle-switch-advanced"
          prevLabel="Advanced switches"
          nextHref="/documentation/lightbox"
          nextLabel="React lightbox"
        />
      </DocContainer>
    </Layout>
  );
};

export default RangeSlider;
