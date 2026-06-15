const example = `
import React, {useState} from "react";
import toast from "react-hot-toast";
import Button from "@/components/elements/base/button/Button";

const notify = () => toast.error("This didn't work.");

<Button onClick={notify}>Show error toast</Button>
`;

export default example;
