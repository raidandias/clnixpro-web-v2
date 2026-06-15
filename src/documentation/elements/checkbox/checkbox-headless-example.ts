const example = `
import React, { useState, useEffect } from "react";
import CheckboxHeadless from "@/components/elements/form/checkbox/CheckboxHeadless";
import Card from "@/components/elements/base/card/Card";
import Avatar from "@/components/elements/base/avatar/Avatar";

const CheckboxHeadless = () => {
  const [optionFirst, setOptionFirst] = useState(false);
  const [optionSecond, setOptionSecond] = useState(false);
  const [optionThird, setOptionThird] = useState(false);
  useEffect(() => {
    setOptionFirst(optionFirst);
    setOptionSecond(optionSecond);
    setOptionThird(optionThird);
  }, [
    optionFirst,
    optionSecond,
    optionThird,
    setOptionFirst,
    setOptionSecond,
    setOptionThird,
  ]);
  return (
    <div className="w-full">
      <form className="mx-auto w-full">
        <fieldset className="w-full space-y-2">
          <div className="flex items-center justify-between border-b border-muted-200 py-2 dark:border-muted-700">
            <legend className="font-sans text-lg font-light text-muted-800 dark:text-muted-100">
              Select people
            </legend>

            <button
              type="reset"
              className="font-sans text-sm font-medium text-primary-500 underline-offset-4 hover:underline"
            >
              Cancel
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <CheckboxHeadless
              checked={optionFirst}
              onChange={() => {
                setOptionFirst(!optionFirst);
              }}
            >
              <Card
                shape="rounded"
                className="border-2 p-4 opacity-50 peer-checked:!border-primary-500 peer-checked:opacity-100 peer-checked:[&_.child]:!text-primary-500"
              >
                <div className="flex w-full items-center gap-2">
                  <Avatar size="xs" src="/img/avatars/10.svg" />

                  <div>
                    <h5 className="font-sans text-sm font-medium leading-none text-muted-800 dark:text-muted-100">
                      Kendra Wilson
                    </h5>

                    <p className="font-sans text-xs text-muted-400">
                      Software Engineer
                    </p>
                  </div>

                  <div className="child ms-auto text-muted-300">
                    <div className="h-3 w-3 rounded-full bg-current"></div>
                  </div>
                </div>
              </Card>
            </CheckboxHeadless>

            <CheckboxHeadless
              checked={optionSecond}
              onChange={() => {
                setOptionSecond(!optionSecond);
              }}
            >
              <Card
                shape="rounded"
                className="border-2 p-4 opacity-50 peer-checked:!border-primary-500 peer-checked:opacity-100 peer-checked:[&_.child]:!text-primary-500"
              >
                <div className="flex w-full items-center gap-2">
                  <Avatar size="xs" src="/img/avatars/15.svg" />

                  <div>
                    <h5 className="font-sans text-sm font-medium leading-none text-muted-800 dark:text-muted-100">
                      Josh Meyers
                    </h5>

                    <p className="font-sans text-xs text-muted-400">
                      Sales Manager
                    </p>
                  </div>

                  <div className="child ms-auto text-muted-300">
                    <div className="h-3 w-3 rounded-full bg-current"></div>
                  </div>
                </div>
              </Card>
            </CheckboxHeadless>

            <CheckboxHeadless
              checked={optionThird}
              onChange={() => {
                setOptionThird(!optionThird);
              }}
            >
              <Card
                shape="rounded"
                className="border-2 p-4 opacity-50 peer-checked:!border-primary-500 peer-checked:opacity-100 peer-checked:[&_.child]:!text-primary-500"
              >
                <div className="flex w-full items-center gap-2">
                  <Avatar size="xs" src="/img/avatars/24.svg" />

                  <div>
                    <h5 className="font-sans text-sm font-medium leading-none text-muted-800 dark:text-muted-100">
                      Anna Lopez
                    </h5>

                    <p className="font-sans text-xs text-muted-400">
                      HR Manager
                    </p>
                  </div>

                  <div className="child ms-auto text-muted-300">
                    <div className="h-3 w-3 rounded-full bg-current"></div>
                  </div>
                </div>
              </Card>
            </CheckboxHeadless>
          </div>
        </fieldset>
      </form>

      <div className="mt-4">
        <div className="max-w-lg rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-2 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            State
          </h5>
          <div className="grid grid-cols-3 gap-2">
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                Option 1:{" "}
                <span className="font-semibold text-primary-500">
                  {optionFirst ? "true" : "false"}
                </span>
              </span>
            </div>
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                Option 2:{" "}
                <span className="font-semibold text-primary-500">
                  {optionSecond ? "true" : "false"}
                </span>
              </span>
            </div>
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                Option 3:{" "}
                <span className="font-semibold text-primary-500">
                  {optionThird ? "true" : "false"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckboxHeadless;
`;

export default example;
