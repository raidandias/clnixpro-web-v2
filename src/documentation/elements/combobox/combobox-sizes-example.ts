const example = `
import React, { useState } from "react";
import ComboBox from "@/components/elements/form/combobox/ComboBox";

const people = [
  { name: "Wade Cooper" },
  { name: "Arlene Mccoy" },
  { name: "Devon Webb" },
  { name: "Tom Cook" },
  { name: "Tanya Fox" },
  { name: "Hellen Schmidt" },
];

const ComboboxSizesDocs = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div className="flex w-full flex-col items-end gap-4 md:flex-row">
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        size="sm"
        classNames="z-[4]"
      ></ComboBox>
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        size="md"
        classNames="z-[3]"
      ></ComboBox>
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        size="lg"
        classNames="z-[2]"
      ></ComboBox>
    </div>
  );
};

export default ComboboxSizesDocs;
`;

export default example;
