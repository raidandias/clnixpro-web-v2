import React from 'react';
import Message from '@/components/elements/base/message/Message';

const MessageColorsDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <Message color="default" label="Iam a default message" />
      <Message color="contrast" label="Iam a contrast message" />
      <Message color="muted" label="Iam a muted message" />
      <Message color="mutedContrast" label="Iam a muted contrast message" />
      <Message color="primary" label="Iam a primary message" />
      <Message color="info" label="Iam a info message" />
      <Message color="success" label="Iam a success message" />
      <Message color="warning" label="Iam a warning message" />
      <Message color="danger" label="Iam a danger message" />
    </div>
  );
};

export default MessageColorsDocs;
