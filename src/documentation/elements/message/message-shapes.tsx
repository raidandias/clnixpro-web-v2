import React from 'react';
import Message from '@/components/elements/base/message/Message';

const MessageShapesDocs = () => {
  return (
    <div className="grid max-w-2xl grid-cols-1 gap-4 md:grid-cols-2">
      <Message shape="straight" label="Iam a default message" />
      <Message shape="rounded" label="Iam a default message" />
      <Message shape="smooth" label="Iam a default message" />
      <Message shape="curved" label="Iam a default message" />
    </div>
  );
};

export default MessageShapesDocs;
