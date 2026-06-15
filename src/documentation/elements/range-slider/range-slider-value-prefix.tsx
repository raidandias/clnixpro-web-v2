import React, { useState } from 'react';
import RangeSlider from '@/components/elements/addons/range-slider/RangeSlider';

const RangeSliderValuePrefix = () => {
  const [rangeValue, setRangeValue] = useState(125);
  return (
    <div className="flex w-full max-w-sm flex-col gap-12 pb-6 pt-2">
      <RangeSlider
        legend
        min={50}
        max={380}
        value={rangeValue}
        valuePrefix="$"
        onSliderChange={(value) => setRangeValue(value)}
      />
    </div>
  );
};

export default RangeSliderValuePrefix;
