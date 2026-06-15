const example = `
import React, { useState } from "react";
import ComboBox from "@/components/elements/form/combobox/ComboBox";

const people = [
  { name: "Wade Cooper", image: "/img/avatars/3.svg" },
  { name: "Arlene Mccoy", image: "/img/avatars/24.svg" },
  { name: "Devon Webb", image: "/img/avatars/16.svg" },
  { name: "Tom Cook", image: "/img/avatars/15.svg" },
  { name: "Tanya Fox", image: "/img/avatars/2.svg" },
  { name: "Hellen Schmidt", image: "/img/avatars/25.svg" },
];

const ComboboxImageDocs = () => {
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

export default ComboboxImageDocs;
`;

export default example;
