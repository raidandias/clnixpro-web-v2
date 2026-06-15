import React, { createContext, useContext, useState } from 'react';

type MailboxContextType = ReturnType<typeof useMailbox>;

const useMailbox = () => {
  const [isMobileMessageActive, setIsMobileMessageActive] = useState(false);
  const [isMobileActive, setIsMobileActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeMessage, setActiveMessage] = useState('message-1');

  return {
    activeMessage,
    isLoading,
    isMobileActive,
    isMobileMessageActive,
    setIsLoading,
    setActiveMessage,
    setIsMobileMessageActive,
    setIsMobileActive,
    toggleMobileSidebar: () => {
      setIsMobileActive(!isMobileActive);
      setIsMobileMessageActive(false);
    },
  };
};

export const MailboxContext = createContext<MailboxContextType | null>(null);

export const MailboxContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <MailboxContext.Provider value={useMailbox()}>
      {children}
    </MailboxContext.Provider>
  );
};

export const useMailboxContext = () => {
  const mailboxContext = useContext(MailboxContext);

  if (!mailboxContext) {
    throw new Error(
      'Ensure useMailboxContext is used within <MailboxContextProvider>',
    );
  }

  return mailboxContext;
};
