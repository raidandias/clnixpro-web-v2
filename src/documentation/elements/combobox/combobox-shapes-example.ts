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

const ComboboxShapesDocs = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="straight"
        label="Search user"
        classNames="z-[4]"
      ></ComboBox>
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="rounded"
        label="Search user"
        classNames="z-[3]"
      ></ComboBox>
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="smooth"
        label="Search user"
        classNames="z-[2]"
      ></ComboBox>
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="curved"
        label="Search user"
        classNames="z-[1]"
      ></ComboBox>
      <ComboBox
        selected={selectedUser}
        setSelected={setSelectedUser}
        items={people}
        shape="full"
        label="Search user"
        classNames="z-0"
      ></ComboBox>
    </div>
  );
};

export default ComboboxShapesDocs;
`;

export default example;
