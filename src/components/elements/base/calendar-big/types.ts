export interface Participant {
  id: string;
  name: string;
  avatar?: string;
  role?: string;
  email?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  description?: string;
  type?: 'appointment' | 'meeting' | 'task';
  color?: string;
  borderColor?: string;
  participants?: Participant[];
}

export type CalendarViewType = 'month' | 'week' | 'day' | 'agenda';
