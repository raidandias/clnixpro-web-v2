const example = `
import React, { useState } from "react";
import ListBox from "@/components/elements/form/listbox/Listbox";

const people = [
  { name: "Wade Cooper" },
  { name: "Arlene Mccoy" },
  { name: "Devon Webb" },
  { name: "Tom Cook" },
  { name: "Tanya Fox" },
  { name: "Hellen Schmidt" },
];

const ListboxSizesDocs = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div className="flex w-full flex-col items-end gap-4 md:flex-row">
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        size="sm"
        classNames="z-[4]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        size="md"
        classNames="z-[3]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        size="lg"
        classNames="z-[2]"
      ></ListBox>
    </div>
  );
};

export default ListboxSizesDocs;
`;

export default example;
