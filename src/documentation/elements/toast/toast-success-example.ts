const example = `
import React, {useState} from "react";
import toast from "react-hot-toast";
import Button from "@/components/elements/base/button/Button";

const notify = () => toast.success("Successfully toasted!");

<Button onClick={notify}>Show success toast</Button>
`;

export default example;
