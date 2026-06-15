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
  {
    id: "2",
    name: "Nasdaq 100",
    status: "hot",
    value: 15122.01,
    growth: -0.33,
    trend: 50.72,
    suffix: "USD",
  },
  {
    id: "3",
    name: "Amazon",
    status: "",
    value: 284.85,
    growth: 0.81,
    trend: 1.08,
    suffix: "USD",
  },
  {
    id: "4",
    name: "Microsoft",
    status: "",
    value: 322.11,
    growth: 0.17,
    trend: 0.28,
    suffix: "USD",
  },
  {
    id: "5",
    name: "BTC/USD",
    status: "",
    value: 28562.89,
    growth: 0.29,
    trend: 152,
    suffix: "USD",
  },
  {
    id: "6",
    name: "Telstra",
    status: "hot",
    value: 729.23,
    growth: -0.12,
    trend: 0.17,
    suffix: "USD",
  },
  {
    id: "7",
    name: "Google",
    status: "hot",
    value: 212.32,
    growth: 0.54,
    trend: 0.67,
    suffix: "USD",
  },
  {
    id: "8",
    name: "Sony",
    status: "",
    value: 176.14,
    growth: 0.12,
    trend: 1.32,
    suffix: "USD",
  },
  {
    id: "9",
    name: "ETH/USD",
    status: "",
    value: 6527.12,
    growth: -0.43,
    trend: 78,
    suffix: "USD",
  },
  {
    id: "10",
    name: "Tesla",
    status: "hot",
    value: 457.49,
    growth: -0.43,
    trend: 156,
    suffix: "USD",
  },
];

<Marquee
  velocity={32}
  resetAfterTries={200}
  scatterRandomly={false}
  direction="ltr"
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
