const example = `
import React, {useState} from "react";
import RangeSlider from "@/components/elements/addons/range-slider/RangeSlider";

const [rangeValue, setRangeValue] = useState(55);

<RangeSlider legend value={rangeValue} onSliderChange={(value) => setRangeValue(value)} />
`;

export default example;
