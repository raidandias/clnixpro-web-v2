const example = `
import React, {useState} from "react";
import { Toaster } from "react-hot-toast";

const [position, setPosition] = useState("top-center");

<Toaster
  position={
    position as
      | "top-center"
      | "top-right"
      | "top-left"
      | "bottom-center"
      | "bottom-right"
      | "bottom-left"
  }
  toastOptions={{
    className:
      "font-sans text-sm bg-white dark:bg-muted-800 dark:text-white",
  }}
/>
`;

export default example;
