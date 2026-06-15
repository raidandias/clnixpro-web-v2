const example = `
import React, { useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import Card from "@/components/elements/base/card/Card";
import RadioHeadless from "@/components/elements/form/radio/RadioHeadless";

const RadioHeadlessDocs = () => {
  const [activeRadio, setActiveRadio] = useState("starter");
  return (
    <div className="w-full">
      <form className="mx-auto w-full">
        <fieldset className="w-full space-y-2">
          <div className="flex items-center justify-between border-b border-muted-200 py-4 mb-4 dark:border-muted-700">
            <legend className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
              Change Plan
            </legend>

            <Link
              href="#"
              className="font-sans text-sm font-medium text-primary-500 underline-offset-4 hover:underline"
            >
              Cancel your plan
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-4">
            <RadioHeadless
              name="radio_custom"
              defaultChecked
              checked={activeRadio === "starter"}
              onChange={() => {
                setActiveRadio("starter");
              }}
            >
              <Card
                shape="curved"
                className="relative border-2 p-5 peer-checked:!border-success-500 peer-checked:!bg-success-500/10 peer-checked:[&>span]:!opacity-100"
              >
                <div className="flex flex-col">
                  <h5 className="mb-3 font-sans text-sm font-medium uppercase leading-tight text-muted-500 dark:text-muted-200">
                    Starter
                  </h5>

                  <h6 className="font-sans font-normal text-muted-800 dark:text-muted-100">
                    <span className="text-4xl">1</span>

                    <span className="text-2xl uppercase">GB</span>
                  </h6>

                  <div className="font-sans">
                    <span className="text-xl font-normal text-muted-800 dark:text-muted-100">
                      $5
                    </span>

                    <span className="text-sm font-medium text-muted-500 dark:text-muted-400">
                      /month
                    </span>
                  </div>
                </div>

                <span className="absolute end-2 top-3 block opacity-0">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="h-7 w-7 text-success-500"
                  />
                </span>
              </Card>
            </RadioHeadless>

            <RadioHeadless
              name="radio_custom"
              checked={activeRadio === "freelancer"}
              onChange={() => {
                setActiveRadio("freelancer");
              }}
            >
              <Card
                shape="curved"
                className="relative border-2 p-5 peer-checked:!border-success-500 peer-checked:!bg-success-500/10 peer-checked:[&>span]:!opacity-100"
              >
                <div className="flex flex-col">
                  <h5 className="mb-3 font-sans text-sm font-medium uppercase leading-tight text-muted-500 dark:text-muted-200">
                    Freelancer
                  </h5>

                  <h6 className="font-sans font-normal text-muted-800 dark:text-muted-100">
                    <span className="text-4xl">5</span>

                    <span className="text-2xl uppercase">GB</span>
                  </h6>

                  <div className="font-sans">
                    <span className="text-xl font-normal text-muted-800 dark:text-muted-100">
                      $10
                    </span>

                    <span className="text-sm font-medium text-muted-500 dark:text-muted-400">
                      /month
                    </span>
                  </div>
                </div>

                <span className="absolute end-2 top-3 block opacity-0">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="h-7 w-7 text-success-500"
                  />
                </span>
              </Card>
            </RadioHeadless>

            <RadioHeadless
              name="radio_custom"
              checked={activeRadio === "business"}
              onChange={() => {
                setActiveRadio("business");
              }}
            >
              <Card
                shape="curved"
                className="relative border-2 p-5 peer-checked:!border-success-500 peer-checked:!bg-success-500/10 peer-checked:[&>span]:!opacity-100"
              >
                <div className="flex flex-col">
                  <h5 className="mb-3 font-sans text-sm font-medium uppercase leading-tight text-muted-500 dark:text-muted-200">
                    Business
                  </h5>

                  <h6 className="font-sans font-normal text-muted-800 dark:text-muted-100">
                    <span className="text-4xl">10</span>

                    <span className="text-2xl uppercase">GB</span>
                  </h6>

                  <div className="font-sans">
                    <span className="text-xl font-normal text-muted-800 dark:text-muted-100">
                      $15
                    </span>

                    <span className="text-sm font-medium text-muted-500 dark:text-muted-400">
                      /month
                    </span>
                  </div>
                </div>

                <span className="absolute end-2 top-3 block opacity-0">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="h-7 w-7 text-success-500"
                  />
                </span>
              </Card>
            </RadioHeadless>

            <RadioHeadless
              name="radio_custom"
              checked={activeRadio === "enterprise"}
              onChange={() => {
                setActiveRadio("enterprise");
              }}
            >
              <Card
                shape="curved"
                className="relative border-2 p-5 peer-checked:!border-success-500 peer-checked:!bg-success-500/10 peer-checked:[&>span]:!opacity-100"
              >
                <div className="flex flex-col">
                  <h5 className="mb-3 font-sans text-sm font-medium uppercase leading-tight text-muted-500 dark:text-muted-200">
                    Enterprise
                  </h5>

                  <h6 className="font-sans font-normal text-muted-800 dark:text-muted-100">
                    <span className="text-4xl">20</span>

                    <span className="text-2xl uppercase">GB</span>
                  </h6>

                  <div className="font-sans">
                    <span className="text-xl font-normal text-muted-800 dark:text-muted-100">
                      $20
                    </span>

                    <span className="text-sm font-medium text-muted-500 dark:text-muted-400">
                      /month
                    </span>
                  </div>
                </div>

                <span className="absolute end-2 top-3 block opacity-0">
                  <Icon
                    icon="ph:check-circle-duotone"
                    className="h-7 w-7 text-success-500"
                  />
                </span>
              </Card>
            </RadioHeadless>
          </div>
        </fieldset>
      </form>
      <div className="mt-4">
        <div className="max-w-sm rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-2 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            Selected plan
          </h5>
          <span className="font-medium text-muted-600 dark:text-muted-100">
            {activeRadio}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RadioHeadlessDocs;
`;

export default example;
