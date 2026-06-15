const example = `
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/elements/addons/popover/Popover";

import Button from "@/components/elements/base/button/Button";

<Popover placement="top">
  <PopoverTrigger>
    <Button size="sm">Top popover</Button>
  </PopoverTrigger>
  <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
    // Custom UI goes here
  </PopoverContent>
</Popover>
`;

export default example;
