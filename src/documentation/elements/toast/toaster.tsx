import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import Radio from '@/components/elements/form/radio/Radio';

const ToasterBase = () => {
  const [position, setPosition] = useState('top-center');
  return (
    <div className="flex w-full items-center gap-2">
      <Toaster
        position={
          position as
            | 'top-center'
            | 'top-right'
            | 'top-left'
            | 'bottom-center'
            | 'bottom-right'
            | 'bottom-left'
        }
        toastOptions={{
          className:
            'font-sans text-sm bg-white dark:bg-muted-800 dark:text-white',
        }}
      />
      <div className="grid grid-cols-2 gap-6 md:grid-cols-3">
        <Radio
          id="top-center"
          value={position}
          onChange={() => {
            setPosition('top-center');
          }}
          label="top center"
          color="primary"
          name="toast_success"
          defaultChecked
        />
        <Radio
          id="top-left"
          value={position}
          onChange={() => {
            setPosition('top-left');
          }}
          label="top left"
          color="primary"
          name="toast_success"
        />
        <Radio
          id="top-right"
          value={position}
          onChange={() => {
            setPosition('top-right');
          }}
          label="top right"
          color="primary"
          name="toast_success"
        />
        <Radio
          id="bottom-center"
          value={position}
          onChange={() => {
            setPosition('bottom-center');
          }}
          label="bottom center"
          color="primary"
          name="toast_success"
        />
        <Radio
          id="bottom-left"
          value={position}
          onChange={() => {
            setPosition('bottom-left');
          }}
          label="bottom left"
          color="primary"
          name="toast_success"
        />
        <Radio
          id="bottom-right"
          value={position}
          onChange={() => {
            setPosition('bottom-right');
          }}
          label="bottom right"
          color="primary"
          name="toast_success"
        />
      </div>
    </div>
  );
};

export default ToasterBase;
