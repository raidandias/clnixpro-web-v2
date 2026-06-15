import React from 'react';
import { Icon } from '@iconify/react';
import Message from '@/components/elements/base/message/Message';
import Avatar from '@/components/elements/base/avatar/Avatar';
import ToggleSwitch from '@/components/elements/form/toggle-switch/ToggleSwitch';

const MessageSlotDocs = () => {
  return (
    <div className="grid max-w-3xl grid-cols-1 gap-4 md:grid-cols-2">
      <Message>
        <div className="flex items-center gap-3">
          <Avatar size="xs" src="/img/avatars/10.svg" />
          <div>
            <p className="text-sm font-normal leading-tight text-muted-800 dark:text-muted-100">
              Kendra Wilson
            </p>
            <p className="text-xs text-muted-400">Just sent you a message</p>
          </div>
        </div>
      </Message>
      <Message>
        <ToggleSwitch
          id="switch-message"
          label="Notifications"
          sublabel="Receive general notifications"
          color="primary"
          defaultChecked
          className="py-0.5"
        />
      </Message>
    </div>
  );
};

export default MessageSlotDocs;
