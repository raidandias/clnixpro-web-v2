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

const ComboboxState = () => {
  const [selectedUser, setSelectedUser] = useState(people[0]);
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <ComboBox
          selected={selectedUser}
          setSelected={setSelectedUser}
          items={people}
          label="Search user"
          classNames="z-[4]"
        ></ComboBox>
      </div>
    </div>
  );
};

export default ComboboxState;
`;

export default example;
