const example = `
import React from "react";
import { Icon } from "@iconify/react";
import Marquee from "react-marquee-slider";

const stocks = [
  {
    id: "1",
    name: "Apple",
    status: "hot",
    value: 284.85,
    growth: -0.57,
    trend: 1.57,
    suffix: "USD",
  },
  // ...
];

<Marquee
  velocity={32}
  resetAfterTries={200}
  scatterRandomly={false}
  direction="rtl"
  onInit={() => console.log("Init")}
  onFinish={() => console.log("Finish")}
>
  {stocks.map((stock, index) => (
    <div
      key="index"
      className="w-[280px] border-b border-t border-muted-200 dark:border-muted-800 py-4 font-sans"
    >
      // Marquee inner content here
  ))}
</Marquee>
`;

export default example;
