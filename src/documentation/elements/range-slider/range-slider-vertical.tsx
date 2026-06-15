import React, { useState } from 'react';
import RangeSlider from '@/components/elements/addons/range-slider/RangeSlider';

const RangeSliderVertical = () => {
  const [rangeValue, setRangeValue] = useState(125);
  return (
    <div className="flex min-h-[280px] w-full max-w-sm flex-col gap-12 pb-6 ps-4 pt-2">
      <RangeSlider
        orientation="vertical"
        legend
        min={50}
        max={380}
        valuePrefix="$"
        valueSuffix="USD"
        value={rangeValue}
        onSliderChange={(value) => setRangeValue(value)}
      />
    </div>
  );
};

export default RangeSliderVertical;
