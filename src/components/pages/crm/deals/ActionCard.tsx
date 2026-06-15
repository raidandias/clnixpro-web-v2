import React, { type FC, useState } from 'react';
import { Icon, type IconifyIcon } from '@iconify/react';

import Card from '@/components/elements/base/card/Card';
import Textarea from '@/components/elements/form/textarea/Textarea';
import Input from '@/components/elements/form/input/Input';
import Select from '@/components/elements/form/select/Select';
import Button from '@/components/elements/base/button/Button';
import DatePicker from '@/components/elements/form/datepicker/DatePicker';

const NOTE_TAB = 'note-tab';
const FILE_TAB = 'file-tab';
const EVENT_TAB = 'event-tab';

const Action: FC<{
  title: string;
  icon: IconifyIcon | string;
  isActive: boolean;
  toggleAction: () => void;
}> = ({ title, icon, toggleAction, isActive }) => {
  return (
    <div
      onClick={() => toggleAction()}
      className={`relative flex cursor-pointer items-center gap-1 px-3 ${
        isActive ? 'text-muted-800 dark:text-muted-100' : 'text-muted-400'
      }`}
    >
      <Icon
        icon={icon}
        className={` h-5  
        w-5`}
      />
      <span className={`text-sm ${isActive ? 'font-medium' : '  '}`}>
        {title}
      </span>
      <div
        className={`absolute -bottom-[27px] end-0 start-0 mx-auto h-0 w-0 border border-transparent border-t-muted-200 dark:border-t-muted-800 ${
          isActive ? 'block' : 'hidden'
        }`}
      ></div>
    </div>
  );
};

const ActionCard = () => {
  const [activeActionTab, setActiveActionTab] = useState(NOTE_TAB);

  return (
    <Card shape="smooth" color="contrast" className="relative">
      <div className="flex items-center bg-muted-100 p-4 dark:bg-muted-800/30">
        <Action
          icon="ph:pencil-line-duotone"
          title="Write a note"
          isActive={activeActionTab === NOTE_TAB}
          toggleAction={() => setActiveActionTab(NOTE_TAB)}
        />

        <Action
          icon="ph:timer-duotone"
          title="Schedule event"
          isActive={activeActionTab === EVENT_TAB}
          toggleAction={() => setActiveActionTab(EVENT_TAB)}
        />

        <Action
          icon="ph:cloud-arrow-up-duotone"
          title="Upload files"
          isActive={activeActionTab === FILE_TAB}
          toggleAction={() => setActiveActionTab(FILE_TAB)}
        />
      </div>

      <div className="action-card-body">
        {activeActionTab === NOTE_TAB && (
          <div className="p-4">
            <Textarea
              className="!border-transparent !shadow-none"
              color="contrast"
              rows={2}
              placeholder="Click here to write a Note ..."
            ></Textarea>
          </div>
        )}

        {activeActionTab === EVENT_TAB && (
          <div className="p-4">
            <form className="px-5 pb-5 pt-0">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Input
                    icon="ph:hexagon-duotone"
                    type="text"
                    className="input"
                    placeholder="Name the event"
                    label="Event name"
                  />
                </div>

                <div className="relative">
                  <DatePicker
                    label="Event date"
                    icon="ion:calendar-outline"
                    placeholder="Pick a date"
                    minDate={new Date()}
                  />
                </div>

                <div className="relative">
                  <Select
                    icon="ph:suitcase-duotone"
                    label="Event type"
                    options={[
                      'Standard',
                      'Meeting',
                      'Call',
                      'Presentation',
                      'Other',
                    ]}
                  />
                </div>

                <div className="relative">
                  <Select
                    icon="ph:map-pin-duotone"
                    label="Event location"
                    options={[
                      'Meeting room A',
                      'Meeting room B',
                      'Offsite',
                      'Remote',
                    ]}
                  />
                </div>

                <div className="relative col-span-2 mt-5">
                  <Textarea
                    label="Description"
                    color="contrast"
                    className="!border-transparent !shadow-none"
                    rows={2}
                    placeholder="Describe the event..."
                  />
                </div>
              </div>
              <div className="mt-5 flex justify-end">
                <Button color="default">Create Event</Button>
              </div>
            </form>
          </div>
        )}

        {activeActionTab === FILE_TAB && (
          <div className="p-4">
            <form>
              <div className="relative">
                <div
                  id="messageFiles"
                  className="flex items-center rounded-lg bg-muted-100 p-2 dark:bg-muted-800"
                >
                  <div className="relative m-2">
                    <input
                      name="files[]"
                      type="file"
                      className="absolute start-0 top-0 z-[1] h-full w-full cursor-pointer opacity-0"
                    />
                    <label className="relative flex h-14 w-14 items-center justify-center rounded-lg border border-dashed border-muted-400 transition-all duration-300">
                      <Icon
                        icon="ph:image-duotone"
                        className="h-6 w-6 text-muted-400 transition-colors duration-300"
                      />
                    </label>
                  </div>
                </div>
                <div className="py-2">
                  <button
                    type="button"
                    className="flex cursor-pointer items-center gap-1 font-sans text-sm text-muted-400"
                  >
                    <Icon
                      icon="lucide:plus"
                      className="h-4 w-4 text-muted-400 transition-colors duration-300"
                    />
                    <span>Attach another file</span>
                  </button>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-[30px]">
                <Textarea
                  className="flex-1 !border-transparent !shadow-none"
                  rows={1}
                  placeholder="A quick note about these files..."
                ></Textarea>
                <Button type="submit" color="default">
                  Upload
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ActionCard;
