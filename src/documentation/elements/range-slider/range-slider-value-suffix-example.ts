const example = `
import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const [rangeValue, setRangeValue] = useState(55);

<RangeSlider legend min={50} max={380} value={rangeValue} valueSuffix="USD" onSliderChange={(value) => setRangeValue(value)} />
`;

export default example;
