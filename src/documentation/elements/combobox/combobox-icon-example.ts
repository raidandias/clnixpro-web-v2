const example = `
import React, { useState } from "react";
import ComboBox from "@/components/elements/form/combobox/ComboBox";

const companies = [
  { name: "Industry", icon: "ph:factory-duotone" },
  { name: "Agency", icon: "ph:buildings-duotone" },
  { name: "Logistics", icon: "ph:warehouse-duotone" },
  { name: "Commerce", icon: "ph:storefront-duotone" },
  { name: "Shipping", icon: "ph:boat-duotone" },
];

const ComboboxIconDocs = () => {
  const [selectedCompany, setSelectedCompany] = useState(companies[0]);
  return (
    <div className="flex w-full flex-col items-end gap-4 md:flex-row">
      <ComboBox
        selected={selectedCompany}
        setSelected={setSelectedCompany}
        items={companies}
        shape="smooth"
        label="Company type"
        size="sm"
        classNames="z-[4]"
      ></ComboBox>
      <ComboBox
        selected={selectedCompany}
        setSelected={setSelectedCompany}
        items={companies}
        shape="smooth"
        label="Company type"
        size="md"
        classNames="z-[3]"
      ></ComboBox>
      <ComboBox
        selected={selectedCompany}
        setSelected={setSelectedCompany}
        items={companies}
        shape="smooth"
        label="Company type"
        size="lg"
        classNames="z-[2]"
      ></ComboBox>
    </div>
  );
};

export default ComboboxIconDocs;
`;

export default example;
