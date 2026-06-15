import React, { type FC, useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import useOnClickOutside from '@/hooks/useOnClickOutside';

import Input from '@/components/elements/form/input/Input';

import { base, form, addon } from '@/data/documentation';

const categories = [
  {
    id: 1,
    name: 'All',
    icon: 'ph:grid-four-duotone',
    elements: [...base, ...form, ...addon],
  },
  {
    id: 2,
    name: 'Base',
    icon: 'ph:sparkle-duotone',
    elements: base,
  },
  {
    id: 3,
    name: 'Form',
    icon: 'ph:toggle-right-duotone',
    elements: form,
  },
  {
    id: 4,
    name: 'Addons',
    icon: 'ph:puzzle-piece-duotone',
    elements: addon,
  },
];

interface LandingNavigationSearchProps
  extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'start' | 'end';
  shape?: 'straight' | 'rounded' | 'smooth' | 'curved';
}

const LandingNavigationSearch: FC<LandingNavigationSearchProps> = ({
  className: classes = '',
  orientation = 'start',
  shape = 'smooth',
}) => {
  //Dropdown menu state and ref
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  //Components state
  const [activeCategory, setActiveCategory] = useState(1);
  //Get selected category elements
  const [activeList, setActiveList] = useState(categories[0].elements);
  //Filter query
  const [query, setQuery] = useState('');

  useEffect(() => {
    const filtered = categories[0].elements.filter((item) => {
      if (!query) return true;
      const queryRegex = new RegExp(query, 'i');
      return item.title.toString().match(queryRegex);
    });
    setActiveList(filtered);
  }, [setActiveList, query]);

  //Handlers
  const handleSearch = (event: any) => {
    const query = event.target.value;
    setQuery(query);
    setActiveCategory(1);
  };

  useOnClickOutside(dropdownRef, () => setShow(false));
  return (
    <div className="relative w-full px-4 md:w-auto ltablet:w-auto">
      <div
        ref={dropdownRef}
        className={`group relative text-start ${classes} ${
          show ? 'active' : ''
        }`}
      >
        <div
          role="button"
          onClick={() => setShow(true)}
          className={`relative flex cursor-pointer items-center justify-center transition-all duration-300 lg:max-w-[260px] ltablet:max-w-[260px]`}
        >
          <Input
            icon="lucide:search"
            placeholder="Search components..."
            value={query}
            onChange={handleSearch}
          />
          {query.length > 0 ? (
            <button
              type="button"
              className="absolute end-1 top-1 flex h-8 w-8 items-center justify-center text-muted-400 transition-colors duration-300 hover:text-muted-700 dark:text-muted-100"
              onClick={() => {
                setQuery('');
              }}
            >
              <Icon icon="lucide:x" className="h-4 w-4" />
            </button>
          ) : (
            ''
          )}
        </div>
        <div
          className={`fixed start-0 top-0 z-50 grid w-full grid-cols-12 overflow-hidden rounded-xl border border-muted-200 bg-white shadow-xl shadow-muted-400/20 transition-colors duration-200 hover:border-primary-500 dark:border-muted-800 dark:bg-muted-800 dark:shadow-muted-800/20 dark:hover:border-primary-500 md:absolute md:top-11 md:z-10 md:w-[660px] ptablet:w-[580px] 
          ${
            show
              ? 'pointer-events-auto translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-[5px] opacity-0'
          }
          ${orientation === 'start' ? '-start-3' : ''}
          ${orientation === 'end' ? '-end-3' : ''}
          ${shape === 'rounded' ? 'rounded-md' : ''}
          ${shape === 'smooth' ? 'rounded-lg' : ''}
          ${shape === 'curved' ? 'rounded-xl' : ''}
        `}
        >
          <div className="col-span-12 bg-muted-50 p-6 dark:bg-muted-900 md:col-span-4">
            <div className="mb-6 flex items-center justify-between px-2 md:hidden">
              <p className="text-lg text-muted-800 dark:text-muted-100">
                Explore components
              </p>
              <button
                type="button"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-muted-200 text-muted-400 transition-colors duration-300 hover:text-muted-700 dark:bg-muted-800 dark:text-muted-100"
                onClick={() => setShow(false)}
              >
                <Icon icon="lucide:x" className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              {categories.map((category, index) => (
                <button
                  key={index}
                  type="button"
                  className={`flex w-full cursor-pointer items-center gap-2 rounded-lg border-2 px-3 py-2 font-sans text-sm transition-all duration-300
                  ${
                    activeCategory === category.id
                      ? 'border-primary-500 bg-primary-500/10 text-primary-500 dark:bg-primary-500/20'
                      : 'border-transparent text-muted-400 hover:bg-muted-200 hover:text-muted-500 dark:hover:bg-muted-800 dark:hover:text-muted-200'
                  }
                `}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setActiveList(categories[index].elements);
                    setQuery('');
                  }}
                >
                  <Icon icon={category.icon} className="h-5 w-5" />
                  <span className="text-sm">{category.name}</span>
                  <Icon
                    icon="lucide:chevron-right"
                    className="ms-auto h-4 w-4"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="relative col-span-12 md:col-span-8">
            <div className="slimscroll max-h-[320px] min-h-[320px] overflow-y-auto p-6">
              <div className="w-full">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {activeList.map((element, index) => (
                    <Link
                      key={index}
                      href={element.href}
                      className="flex flex-col gap-2 rounded-lg border border-muted-200 bg-white p-3 text-start transition-all duration-300 hover:border-primary-500 hover:shadow-xl hover:shadow-muted-300/30 dark:border-muted-700 dark:bg-muted-900 dark:hover:border-primary-500 dark:hover:shadow-muted-800/20"
                    >
                      <div className="flex items-center gap-2 leading-tight">
                        <Icon
                          icon={element.icon}
                          className="h-4 w-4 shrink-0 text-primary-500"
                        />
                        <div className="font-sans">
                          <div className="text-sm text-muted-800 dark:text-muted-100">
                            <span>{element.title}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 w-full bg-white blur-xl dark:bg-muted-800"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingNavigationSearch;
