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

const ListboxColorsDocs = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div className="flex w-full flex-col items-end gap-4 md:flex-row">
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        color="default"
        classNames="z-[4]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        color="contrast"
        classNames="z-[3]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        color="muted"
        classNames="z-[2]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        color="mutedContrast"
        classNames="z-[1]"
      ></ListBox>
    </div>
  );
};

export default ListboxColorsDocs;
`;

export default example;
