import React, { useState, useEffect } from 'react';
import Input from '@/components/elements/form/input/Input';

const InputState = () => {
  const [inputState, setInputState] = useState<string>('John Doe');
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
        <Input
          label="Username"
          placeholder="Ex: John the Great"
          value={inputState}
          onChange={(e) => setInputState(e.target.value)}
        />
      </div>
      <div className="mt-4">
        <div className="max-w-lg rounded-lg bg-muted-100 p-6 dark:bg-muted-900">
          <h5 className="mb-4 text-xs font-medium uppercase text-muted-500 dark:text-muted-400">
            State
          </h5>
          <div className="grid grid-cols-1 gap-2">
            <div className="text-sm font-medium text-muted-600 dark:text-muted-100">
              <span>
                <span className="font-semibold text-primary-500">
                  <pre>{JSON.stringify(inputState)}</pre>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputState;
