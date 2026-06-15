import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay, isWeekend } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Icon } from '@iconify/react';
import type { CalendarEvent, CalendarViewType } from './types';
// import { CalendarViewType } from './types';
import { getEventColor, getEventTypeLabel } from './utils';
import classNames from 'classnames';
import { useState } from 'react';
import Modal from '../modal/Modal';
import Card from '../card/Card';
import IconButton from '../button-icon/IconButton';
import Button from '../button/Button';
import Avatar from '../avatar/Avatar';
import AvatarGroup from '../avatar/AvatarGroup';

const locales = {
  'pt-BR': ptBR,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

interface CalendarBigProps {
  events: CalendarEvent[];
  onSelectEvent?: (event: CalendarEvent) => void;
  onSelectSlot?: (slotInfo: { start: Date; end: Date; action: 'select' | 'click' | 'doubleClick' }) => void;
  style?: React.CSSProperties;
  className?: string;
}

const NavigationButton = ({ onClick, icon }: { onClick: () => void; icon: string }) => (
  <button
    onClick={onClick}
    className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-all duration-300"
  >
    <Icon icon={`lucide:${icon}`} className="w-5 h-5 text-gray-600 dark:text-gray-300" />
  </button>
);

const ViewButton = ({ view, active, onClick }: { view: CalendarViewType; active: boolean; onClick: () => void }) => (
  <button
    onClick={onClick}
    className={classNames(
      'px-3 py-1.5 rounded-full text-sm transition-colors duration-300',
      active
        ? 'bg-primary-500 text-white'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
    )}
  >
    {view === 'month' && 'Mês'}
    {view === 'week' && 'Semana'}
    {view === 'day' && 'Hoje'}
    {view === 'agenda' && 'Agenda'}
  </button>
);

interface CustomToolbarProps {
  onNavigate: (action: 'PREV' | 'NEXT' | 'TODAY' | 'DATE') => void;
  date: Date;
  label: string;
  onView: (view: string) => void;
  views: string[];
}

const CustomToolbar = ({ onNavigate, date, label, onView, views }: CustomToolbarProps) => (
  <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
    <div className="flex items-center gap-4">
      <button
        onClick={() => onNavigate('TODAY')}
        className="px-4 py-2 text-sm font-medium rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-900 dark:text-primary-300 dark:hover:bg-primary-800"
      >
        Hoje
      </button>
      <div className="flex items-center gap-2">
        <NavigationButton onClick={() => onNavigate('PREV')} icon="chevron-left" />
        <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          {format(date, 'MMMM yyyy', { locale: ptBR })}
        </span>
        <NavigationButton onClick={() => onNavigate('NEXT')} icon="chevron-right" />
      </div>
    </div>
    <div className="flex gap-2">
      {views.map((view) => (
        <ViewButton
          key={view}
          view={view as CalendarViewType}
          active={label === view}
          onClick={() => onView(view)}
        />
      ))}
    </div>
  </div>
);

export const CalendarBig: React.FC<CalendarBigProps> = ({
  events,
  onSelectEvent,
  onSelectSlot,
  style,
  className,
}) => {
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
    if (onSelectEvent) {
      onSelectEvent(event);
    }
  };

  return (
    <>
      <div className={classNames('h-full', className)} style={{ height: '100%', ...style }}>
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 'calc(100vh - 200px)', ...style }}
          className={classNames(
            'bg-white dark:bg-gray-900 rounded-lg shadow-xl',
            'border border-gray-200 dark:border-gray-700',
            '[&_.rbc-header]:py-2 [&_.rbc-header]:border-gray-200 [&_.rbc-header]:dark:border-gray-700 [&_.rbc-header]:font-medium',
            '[&_.rbc-month-view]:border-gray-200 [&_.rbc-month-view]:dark:border-gray-700',
            '[&_.rbc-day-bg]:hover:bg-gray-50 [&_.rbc-day-bg]:dark:hover:bg-gray-800',
            '[&_.rbc-today]:bg-primary-50 [&_.rbc-today]:dark:bg-primary-900/20',
            '[&_.rbc-off-range-bg]:bg-gray-50 [&_.rbc-off-range-bg]:dark:bg-gray-800/50',
            '[&_.rbc-event]:!bg-primary-500 [&_.rbc-event]:!text-white [&_.rbc-event]:rounded-md [&_.rbc-event]:shadow-sm',
            '[&_.rbc-show-more]:text-primary-600 [&_.rbc-show-more]:dark:text-primary-400',
            '[&_.rbc-time-header]:border-gray-200 [&_.rbc-time-header]:dark:border-gray-700',
            '[&_.rbc-time-content]:border-gray-200 [&_.rbc-time-content]:dark:border-gray-700',
            '[&_.rbc-time-slot]:text-gray-600 [&_.rbc-time-slot]:dark:text-gray-400',
            '[&_.rbc-current-time-indicator]:bg-primary-500',
            '[&_.rbc-overlay]:!bg-white [&_.rbc-overlay]:dark:!bg-gray-900 [&_.rbc-overlay]:shadow-xl [&_.rbc-overlay]:rounded-lg [&_.rbc-overlay]:border [&_.rbc-overlay]:border-gray-200 [&_.rbc-overlay]:dark:border-gray-700',
            '[&_.rbc-overlay-header]:bg-gray-50 [&_.rbc-overlay-header]:dark:bg-gray-800 [&_.rbc-overlay-header]:p-4 [&_.rbc-overlay-header]:border-b [&_.rbc-overlay-header]:border-gray-200 [&_.rbc-overlay-header]:dark:border-gray-700 [&_.rbc-overlay-header]:font-medium'
          )}
          onSelectEvent={handleEventClick}
          onSelectSlot={onSelectSlot}
          selectable="ignoreEvents"
          popup
          step={30}
          timeslots={2}
          showMultiDayTimes
          enableAutoScroll
          formats={{
            timeGutterFormat: (date: Date) => format(date, 'HH:mm'),
            eventTimeRangeFormat: () => '',
            dayHeaderFormat: (date: Date) => format(date, 'EEEE, dd/MM', { locale: ptBR }),
            dayRangeHeaderFormat: ({ start, end }: { start: Date; end: Date }) =>
              `${format(start, 'dd', { locale: ptBR })} - ${format(end, 'dd/MM', { locale: ptBR })}`,
            monthHeaderFormat: (date: Date) => format(date, 'MMMM yyyy', { locale: ptBR }),
            dayFormat: (date: Date) => format(date, 'EEEEE', { locale: ptBR }).toUpperCase(),
            eventTimeRangeEndFormat: () => '',
          }}
          messages={{
            allDay: 'Dia inteiro',
            previous: 'Anterior',
            next: 'Próximo',
            today: 'Hoje',
            month: 'Mês',
            week: 'Semana',
            day: 'Dia',
            agenda: 'Agenda',
            date: 'Data',
            time: 'Hora',
            event: 'Agenda',
            noEventsInRange: 'Não há eventos neste período.',
            showMore: (total) => `+${total} agendas`,
          }}
          eventPropGetter={(event: CalendarEvent) => ({
            className: classNames(
              'rounded-md border-l-4 transition-all duration-300 hover:shadow-lg',
              getEventColor(event.type)
            ),
            style: {
              backgroundColor: event.color,
              borderColor: event.borderColor,
            },
          })}
          dayPropGetter={(date: Date) => ({
            className: classNames('transition-colors duration-200', {
              'bg-gray-50 dark:bg-gray-800': isWeekend(date),
              'hover:bg-gray-100 dark:hover:bg-gray-700': true,
            }),
          })}
          components={{
            toolbar: CustomToolbar,
            eventWrapper: ({ event, children }: { event: CalendarEvent; children?: React.ReactNode }) => (
              <div
                className={classNames(
                  'group cursor-pointer transition-all duration-300',
                  'hover:ring-2 hover:ring-primary-400 hover:ring-offset-2 dark:hover:ring-offset-gray-900'
                )}
                style={{
                  backgroundColor: getEventColor((event as CalendarEvent).type),
                }}
              >
                {children}
              </div>
            ),
            event: (props: { event: CalendarEvent; isAllDay?: boolean; continuesPrior?: boolean; continuesAfter?: boolean }) => {
              const isMonthView = props.isAllDay;

              return (
                <div className={classNames(
                  "h-full",
                  isMonthView ? "p-1" : "px-2 py-1"
                )}>
                  <div className="flex items-center justify-between gap-2 min-w-0">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: props.event.color }}
                      />
                      <span className="text-xs font-medium truncate text-white">
                        {props.event.title}
                      </span>
                    </div>
                    {props.event.participants && props.event.participants.length > 0 && (
                      <AvatarGroup
                        avatars={props.event.participants.map(p => ({ src: p.avatar || '', text: p.name }))}
                        size="xxxs"
                        limit={3}
                        className="flex-shrink-0"
                      />
                    )}
                  </div>
                </div>
              );
            },
            popupContinuesEarlier: () => (
              <div className="text-xs text-muted-500 dark:text-muted-400 p-1">
                <Icon icon="lucide:more-horizontal" className="h-4 w-4" />
              </div>
            ),
            popupContinuesLater: () => (
              <div className="text-xs text-muted-500 dark:text-muted-400 p-1">
                <Icon icon="lucide:more-horizontal" className="h-4 w-4" />
              </div>
            ),
          } as any}
          tooltipAccessor={(event: CalendarEvent) =>
            `${event.title}\n${format(event.start, 'HH:mm')} - ${format(event.end, 'HH:mm')}\n${event.description || ''
            }`
          }
          views={['month', 'week', 'day', 'agenda']}
        />
      </div>

      <Modal
        open={isModalOpen}
        size="md"
        onBackdropClick={() => setIsModalOpen(false)}
      >
        <Card shape="smooth">
          <div className="flex items-center justify-between p-4 md:p-6">
            <p className="font-sans text-lg font-medium text-muted-900 dark:text-white">
              Detalhes do Agendamento
            </p>
            <IconButton
              size="md"
              shape="full"
              onClick={() => setIsModalOpen(false)}
            >
              <Icon icon="lucide:x" className="h-4 w-4" />
            </IconButton>
          </div>
          {selectedEvent && (
            <div className="p-4 md:px-6 md:py-8">
              <div className="mx-auto w-full max-w-xs">
                <h5 className="font-sans text-lg font-medium text-muted-900 dark:text-white mb-4">
                  {selectedEvent.title}
                </h5>
                <div className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-muted-500 dark:text-muted-400">
                      <Icon icon="lucide:calendar" className="h-4 w-4" />
                      <span>{format(selectedEvent.start, "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-500 dark:text-muted-400">
                      <Icon icon="lucide:clock" className="h-4 w-4" />
                      <span>
                        {format(selectedEvent.start, 'HH:mm')} - {format(selectedEvent.end, 'HH:mm')}
                      </span>
                    </div>
                    {selectedEvent.description && (
                      <div className="flex items-start gap-2 text-muted-500 dark:text-muted-400">
                        <Icon icon="lucide:file-text" className="h-4 w-4 mt-1" />
                        <p>{selectedEvent.description}</p>
                      </div>
                    )}
                  </div>

                  {selectedEvent.participants && selectedEvent.participants.length > 0 && (
                    <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                      <h6 className="text-sm font-medium text-muted-900 dark:text-white mb-3 flex items-center gap-2">
                        <Icon icon="lucide:users" className="h-4 w-4" />
                        Participantes
                      </h6>
                      <div className="space-y-3">
                        {selectedEvent.participants.map((participant) => (
                          <div
                            key={participant.id}
                            className="flex items-center gap-3"
                          >
                            <Avatar
                              src={participant.avatar}
                              size="sm"
                              text={participant.name}
                            />
                            <div>
                              <p className="text-sm font-medium text-muted-900 dark:text-white">
                                {participant.name}
                              </p>
                              {(participant.role || participant.email) && (
                                <p className="text-xs text-muted-500 dark:text-muted-400">
                                  {participant.role || participant.email}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
          <div className="p-4 md:p-6">
            <div className="flex w-full justify-end gap-2">
              <Button
                shape="smooth"
                onClick={() => setIsModalOpen(false)}
              >
                Fechar
              </Button>
              <Button variant="solid" color="primary" shape="smooth">
                Editar
              </Button>
            </div>
          </div>
        </Card>
      </Modal>
    </>
  );
};