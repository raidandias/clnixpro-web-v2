import React from 'react';
import ToolTip from '@/components/elements/base/tooltips/Tooltip';
import Avatar from '@/components/elements/base/avatar/Avatar';

const TooltipPositionsDocs = () => {
  return (
    <div className="flex flex-wrap items-end gap-2">
      <ToolTip content="Top position">
        <Avatar src="/img/avatars/24.svg" size="sm" />
      </ToolTip>
      <ToolTip content="Bottom position" position="bottom">
        <Avatar src="/img/avatars/10.svg" size="sm" />
      </ToolTip>
      <ToolTip content="Start position" position="start">
        <Avatar src="/img/avatars/15.svg" size="sm" />
      </ToolTip>
      <ToolTip content="End position" position="end">
        <Avatar src="/img/avatars/20.svg" size="sm" />
      </ToolTip>
    </div>
  );
};

export default TooltipPositionsDocs;
