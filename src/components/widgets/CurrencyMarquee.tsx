import React from 'react';
import { Icon } from '@iconify/react';
import Marquee from 'react-marquee-slider';

import Card from '@/components/elements/base/card/Card';
import Tag from '@/components/elements/base/tag/Tag';

import { currenciesMarket } from '@/data/cryptocurrency';

const CurrencyMarquee = () => {
  return (
    <div className="flex w-full gap-3">
      <Marquee
        velocity={32}
        resetAfterTries={200}
        scatterRandomly={false}
        direction="ltr"
        onInit={() => console.log('Init')}
        onFinish={() => console.log('Finish')}
      >
        {currenciesMarket.map((currency, index) => (
          <div key={`child-${currency.id}`} className="w-[280px] px-2">
            <Card color="contrast" className=" p-4">
              <div className="flex items-center gap-2">
                <Icon icon={currency.icon} className="h-8 w-8" />
                <div className="font-sans">
                  <p className="text-xs leading-tight text-muted-400">
                    {currency.name}
                  </p>
                  <div className="font-medium text-muted-800 dark:text-muted-100">
                    <span>${currency.price.toLocaleString('en-US')}</span>
                  </div>
                </div>
                <div className="ms-auto flex h-full items-center">
                  <Tag
                    variant="pastel"
                    shape="full"
                    color={currency.growth < 0 ? 'danger' : 'success'}
                    className="scale-95 text-xs"
                  >
                    {currency.growth < 0 ? '' : '+'}
                    {currency.growth.toFixed(2)}%
                  </Tag>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default CurrencyMarquee;
