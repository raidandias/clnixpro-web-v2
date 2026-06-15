const example = `
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverDescription,
  PopoverHeading,
  PopoverClose,
} from "@/components/elements/addons/popover/Popover";

import Button from "@/components/elements/base/button/Button";

<Popover placement="top">
  <PopoverTrigger>
    <Button size="sm">Top popover</Button>
  </PopoverTrigger>
  <PopoverContent className="relative z-50 flex w-72 gap-2 rounded-lg border border-muted-200 bg-white p-4 shadow-xl shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-800 dark:shadow-muted-800/20">
    <IconBox
      icon="ph:hand-waving-duotone"
      shape="straight"
      mask="blob"
      size="sm"
      color="yellow"
      variant="pastel"
    />
    <div className="pe-3">
      <PopoverHeading className="mb-1 font-sans text-sm font-medium text-muted-800 dark:text-muted-100">
        Hey there!
      </PopoverHeading>
      <PopoverDescription className="font-sans text-xs leading-tight text-muted-500 dark:text-muted-400">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et quod
        est munus.
      </PopoverDescription>
    </div>
    <PopoverClose className="absolute end-4 top-4 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-muted-400 transition-colors duration-300 hover:bg-muted-100 hover:text-muted-800 dark:hover:bg-muted-700 dark:hover:text-muted-100" />
  </PopoverContent>
</Popover>
`;

export default example;
