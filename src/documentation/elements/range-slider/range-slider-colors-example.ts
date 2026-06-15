const example = `
import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const [rangeValue, setRangeValue] = useState(55);

<RangeSlider value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
<RangeSlider color="info" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
<RangeSlider color="success" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
<RangeSlider color="warning" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
<RangeSlider color="danger" value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
`;

export default example;
