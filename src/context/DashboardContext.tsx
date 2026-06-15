import { DASHBOARD } from '@/data/constants/icon-sidabar';
import { createContext, useContext, useState } from 'react';

type DashboardContextType = ReturnType<typeof useDashboard>;

const useDashboard = () => {
  const [sidebarOpened, setSidebarOpened] = useState(false);
  const [isPanelOpened, setIsPanelOpened] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSidebarOpenedMobile, setIsSidebarOpenedMobile] = useState(false);
  const [activeSidebar, setActiveSidebar] = useState(DASHBOARD);

  return {
    setActiveSidebar: (s: string) => setActiveSidebar(s),
    setIsPanelOpened: (b: boolean) => setIsPanelOpened(b),
    setIsSidebarOpenedMobile: (b: boolean) => setIsSidebarOpenedMobile(b),
    setSidebarOpened: (b: boolean) => setSidebarOpened(b),
    activeSidebar,
    isPanelOpened,
    isSidebarOpenedMobile,
    sidebarOpened,
    isProfileOpen,
    setIsProfileOpen: (b: boolean) => setIsProfileOpen(b),
  };
};

export const DashboardContext = createContext<DashboardContextType | null>(
  null,
);

export const DashboardContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <DashboardContext.Provider value={useDashboard()}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => {
  const dashboardContext = useContext(DashboardContext);

  if (!dashboardContext) {
    throw new Error(
      'Ensure useDashboardContext is used within <DashboardContextProvider>',
    );
  }

  return dashboardContext;
};
