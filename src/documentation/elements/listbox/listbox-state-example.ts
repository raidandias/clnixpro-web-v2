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

const ListboxState = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <ListBox
          selected={selectedUser}
          setSelected={setSelectedUser}
          items={people}
          label="Select user"
          classNames="z-[4]"
        ></ListBox>
      </div>
    </div>
  );
};

export default ListboxState;
`;

export default example;
