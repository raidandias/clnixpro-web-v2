import React, { type FC } from 'react';

interface ChatOverlayProps {
  visible?: boolean;
  onOverlayClick?: () => void;
}

const ChatOverlay: FC<ChatOverlayProps> = ({
  visible = false,
  onOverlayClick,
}) => {
  return (
    <div
      role="button"
      className={`fixed inset-0 z-10 bg-muted-900/50 transition-opacity duration-300 lg:hidden ${
        visible ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
      onClick={() => {
        onOverlayClick?.();
      }}
    ></div>
  );
};

export default ChatOverlay;
