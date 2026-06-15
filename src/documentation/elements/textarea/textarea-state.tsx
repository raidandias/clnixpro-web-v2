import React, { useState } from 'react';
import Textarea from '@/components/elements/form/textarea/Textarea';

const TextareaState = () => {
  const [textareaState, setTextareaState] = useState<string>(
    'Some important message...',
  );
  return (
    <div>
      <div className="grid max-w-xl grid-cols-1 gap-4 md:grid-cols-2">
        <Textarea
          value={textareaState}
          label="Notes"
          rows={4}
          placeholder="Write a quick note..."
          onChange={(e) => setTextareaState(e.target.value)}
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
                  <pre>{JSON.stringify(textareaState)}</pre>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextareaState;
