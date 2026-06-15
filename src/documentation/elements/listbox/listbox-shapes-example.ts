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

const ListboxShapesDocs = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="straight"
        label="Select user"
        classNames="z-[4]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="rounded"
        label="Select user"
        classNames="z-[3]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Select user"
        classNames="z-[2]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="curved"
        label="Select user"
        classNames="z-[1]"
      ></ListBox>
      <ListBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="full"
        label="Select user"
        classNames="z-0"
      ></ListBox>
    </div>
  );
};

export default ListboxShapesDocs;
`;

export default example;
