import React, { createContext, useContext, useState } from 'react';

type LayoutContextType = ReturnType<typeof useLayout>;

const STORAGE_KEY = 'PREFERED_LAYOUT';

export const LAYOUTS = [
  'sidebar-panel',
  'sidebar-panel-float',
  'sidebar-collapse',
  'sideblock',
  'sidedock',
  'top-navigation',
] as const;

export type LayoutType = (typeof LAYOUTS)[number];

const useLayout = () => {
  // Layout travado no 'sidebar-panel' (único com a navegação do ClinixPro).
  // Ignoramos a preferência salva para não cair nos layouts de demonstração
  // do template, agora que o seletor de layout foi removido.
  const [activeLayout, setActiveLayout] = useState<LayoutType>('sidebar-panel');

  return {
    activeLayout,
    setActiveLayout: (layout: LayoutType) => {
      setActiveLayout(layout);

      localStorage.setItem(STORAGE_KEY, layout);
    },
  };
};

export const LayoutContext = createContext<LayoutContextType | null>(null);

export const LayoutContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <LayoutContext.Provider value={useLayout()}>
      {children}
    </LayoutContext.Provider>
  );
};

export const useLayoutContext = () => {
  const layoutContext = useContext(LayoutContext);
  if (!layoutContext) {
    throw new Error(
      'Ensure useLayoutContext is used within <LayoutContextProvider>',
    );
  }

  return layoutContext;
};
