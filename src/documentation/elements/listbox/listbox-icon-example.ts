const example = `
import React, { useState } from "react";
import ListBox from "@/components/elements/form/listbox/Listbox";

const companies = [
  { name: "Industry", icon: "ph:factory-duotone" },
  { name: "Agency", icon: "ph:buildings-duotone" },
  { name: "Logistics", icon: "ph:warehouse-duotone" },
  { name: "Commerce", icon: "ph:storefront-duotone" },
  { name: "Shipping", icon: "ph:boat-duotone" },
];

const ListboxIconDocs = () => {
  const [selectedCompany, setSelectedCompany] = useState(companies[0]);
  return (
    <div className="flex w-full flex-col items-end gap-4 md:flex-row">
      <ListBox
        selected={selectedCompany}
        setSelected={setSelectedCompany}
        items={companies}
        shape="smooth"
        label="Company type"
        size="sm"
        classNames="z-[4]"
      ></ListBox>
      <ListBox
        selected={selectedCompany}
        setSelected={setSelectedCompany}
        items={companies}
        shape="smooth"
        label="Company type"
        size="md"
        classNames="z-[3]"
      ></ListBox>
      <ListBox
        selected={selectedCompany}
        setSelected={setSelectedCompany}
        items={companies}
        shape="smooth"
        label="Company type"
        size="lg"
        classNames="z-[2]"
      ></ListBox>
    </div>
  );
};

export default ListboxIconDocs;
`;

export default example;
