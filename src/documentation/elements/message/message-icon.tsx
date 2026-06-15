import React from 'react';
import Message from '@/components/elements/base/message/Message';

const MessageIconDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <Message icon="ph:robot-duotone" color="default" label="Default color" />
      <Message
        icon="ph:hand-waving-duotone"
        color="contrast"
        label="Contrast color"
      />
      <Message
        icon="ph:bell-simple-z-duotone"
        color="muted"
        label="Muted color"
      />
      <Message
        icon="ph:infinity-duotone"
        color="mutedContrast"
        label="Muted contrast color"
      />
      <Message icon="ph:rocket-duotone" color="primary" label="Primary color" />
      <Message icon="ph:info-duotone" color="info" label="Info color" />
      <Message
        icon="ph:check-circle-duotone"
        color="success"
        label="Success color"
      />
      <Message
        icon="ph:warning-duotone"
        color="warning"
        label="Warning color"
      />
      <Message
        icon="ph:warning-octagon-duotone"
        color="danger"
        label="Danger color"
      />
    </div>
  );
};

export default MessageIconDocs;
