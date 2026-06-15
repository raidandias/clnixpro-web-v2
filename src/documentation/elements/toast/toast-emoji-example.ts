const example = `
import React, {useState} from "react";
import toast from "react-hot-toast";
import Button from "@/components/elements/base/button/Button";

const notify = () =>
  toast("You did well, good job!", {
    icon: "👏",
  });

<Button onClick={notify}>Show emoji toast</Button>
`;

export default example;
