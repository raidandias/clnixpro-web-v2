import { type CalendarEvent } from './types';

export const getEventColor = (type?: string) => {
  switch (type) {
    case 'appointment':
      return 'bg-blue-500 border-blue-600';
    case 'meeting':
      return 'bg-green-500 border-green-600';
    case 'task':
      return 'bg-purple-500 border-purple-600';
    default:
      return 'bg-primary-500 border-primary-600';
  }
};

export const getEventTypeLabel = (type?: string) => {
  switch (type) {
    case 'appointment':
      return 'Consulta';
    case 'meeting':
      return 'Reunião';
    case 'task':
      return 'Tarefa';
    default:
      return 'Evento';
  }
};
