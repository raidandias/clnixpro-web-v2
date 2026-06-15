import type { LayoutType } from '@/context/LayoutContext';

export const layoutWrapperClasses: Record<LayoutType, string> = {
  'sidebar-panel':
    'lg:ms-20 lg:w-[calc(100%_-_80px)] pt-16 px-4 ptablet:px-6 ltablet:px-6 lg:px-12 pb-20',
  'sidebar-panel-float':
    'lg:ms-20 lg:w-[calc(100%_-_80px)] pt-16 px-4 ptablet:px-6 ltablet:px-6 lg:px-12 pb-20',

  'sidebar-collapse': 'pt-16 px-4 ptablet:px-6 ltablet:px-6 lg:px-12 pb-20',
  sideblock: 'pt-16 px-4 ptablet:px-6 ltablet:px-6 lg:px-12 pb-20',
  sidedock: 'px-4  ptablet:px-6 ltablet:px-6 lg:px-12 pb-20',
  'top-navigation': 'pt-16 px-4 ptablet:px-6 ltablet:px-6 lg:px-12 pb-20',
};

export const layoutPushedClasses: Record<LayoutType, string> = {
  'sidebar-panel': 'translate-x-[250px]',
  'sidebar-panel-float': 'translate-x-[250px]',
  'sidebar-collapse': 'lg:ms-[280px] lg:w-[calc(100%_-_280px)]',
  sideblock: 'lg:ms-[280px] lg:w-[calc(100%_-_280px)]',
  sidedock: 'lg:ms-[320px] lg:w-[calc(100%-320px)]',
  'top-navigation': '',
};

export const layoutNotPushedClasses: Record<LayoutType, string> = {
  'sidebar-panel': '',
  'sidebar-panel-float': '',
  'sidebar-collapse': 'lg:ms-[80px] lg:w-[calc(100%_-_80px)]',
  sideblock: '',
  sidedock: 'lg:ms-20 lg:w-[calc(100%-80px)]',
  'top-navigation': '',
};
