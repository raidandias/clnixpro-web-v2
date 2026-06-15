import { create } from 'zustand';
import type { StateCreator } from 'zustand';
import type {
  FindAllItemOutputDto,
  FindOneItemOutputDto,
} from '@/sdk/health-items/api';

interface Filters {
  page: number;
  perPage: number;
  id?: string;
  accountId?: string;
  name?: string;
  title?: string;
  description?: string;
}

interface ItemStore {
  items: FindAllItemOutputDto;
  selectedItem: FindOneItemOutputDto | null;
  filters: Filters;
  setItems: (items: FindAllItemOutputDto) => void;
  setSelectedItem: (item: FindOneItemOutputDto | null) => void;
  setFilters: (filters: Partial<Filters>) => void;
}

export const useItemStore = create<ItemStore>((setState, getState) => ({
  items: {
    data: [],
    pageInfo: {
      totalItems: 0,
      page: 1,
      perPage: 10,
      totalPages: 0,
      nextPage: null,
      prevPage: null,
      remainingPages: 0,
    },
  },
  selectedItem: null,
  filters: {
    page: 1,
    perPage: 10,
  },
  setItems: (items: FindAllItemOutputDto) => setState({ items }),
  setSelectedItem: (selectedItem: FindOneItemOutputDto | null) =>
    setState({ selectedItem }),
  setFilters: (filters: Partial<Filters>) =>
    setState((state) => ({
      filters: { ...state.filters, ...filters },
    })),
}));
