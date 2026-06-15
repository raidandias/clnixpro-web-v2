import React, { type FC, useState, useEffect } from 'react';
import { Icon } from '@iconify/react';
import Prism from 'prismjs';
import 'prismjs/components/prism-jsx';
import 'prismjs/themes/prism-tomorrow.css';

import LandingThemedCard from '@/components/pages/landing/LandingThemedCard';

import { code } from '@/data/landing';

const LandingComponents: FC = () => {
  const [activeTab, setActiveTab] = useState('straight');
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    const highlight = async () => {
      await Prism.highlightAll();
    };
    highlight();
  });
  return (
    <div className="bg-white py-24 dark:bg-muted-900">
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="mb-10 max-w-2xl">
          <p className="mb-4 inline-block rounded-full bg-success-400 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-teal-900">
            Great Features
          </p>
          <h2 className="mx-auto mb-4 font-sans text-4xl font-light leading-tight text-muted-800 dark:text-white ltablet:text-3xl">
            Build beautiful Components
          </h2>
          <p className="mx-auto mb-4 font-sans leading-normal text-muted-500 dark:text-muted-100 lg:mx-0 lg:max-w-xl ltablet:mx-0 ltablet:max-w-xl">
            Xpulse ships with all the building blocks you need to build
            beautiful applications and components. Use the existing components
            as is or as a starting base for your own. Explore many customization
            options!
          </p>
        </div>

        <div className="rounded-2xl border border-transparent md:border-muted-200 md:p-4 md:dark:border-muted-800">
          <div className="rounded-xl bg-transparent md:bg-muted-100 md:p-6 md:dark:bg-muted-800/60">
            <div className="mx-auto w-full max-w-full md:max-w-2xl lg:max-w-4xl xl:max-w-6xl">
              <div className="relative">
                <div className="mb-4 flex items-center justify-center lg:justify-between">
                  <div className="relative flex w-full max-w-[300px] rounded-full bg-white p-1 font-sans dark:bg-muted-900">
                    <button
                      className={`relative z-10 h-9 flex-1 text-sm transition-colors duration-300 ${
                        activeTab === 'straight'
                          ? `font-medium text-white`
                          : `text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-300`
                      }`}
                      onClick={() => setActiveTab('straight')}
                    >
                      Straight
                    </button>
                    <button
                      className={`relative z-10 h-9 flex-1 text-sm transition-colors duration-300 ${
                        activeTab === 'relaxed'
                          ? `font-medium text-white`
                          : `text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-300`
                      }`}
                      onClick={() => setActiveTab('relaxed')}
                    >
                      Relaxed
                    </button>
                    <button
                      className={`relative z-10 h-9 flex-1 text-sm transition-colors duration-300 ${
                        activeTab === 'creative'
                          ? `font-medium text-white`
                          : `text-muted-400 hover:text-muted-500 dark:text-muted-600 dark:hover:text-muted-300`
                      }`}
                      onClick={() => setActiveTab('creative')}
                    >
                      Creative
                    </button>
                    <div
                      className={`absolute start-1 top-1 h-9 w-1/3 rounded-full bg-primary-500 transition-all duration-300 
                        ${activeTab === 'straight' ? 'ms-0' : ''} 
                        ${activeTab === 'relaxed' ? 'ms-[33.3%]' : ''} 
                        ${activeTab === 'creative' ? 'ms-[64%]' : ''}
                      `}
                    ></div>
                  </div>
                  <div className="hidden items-center gap-2 px-4 lg:flex">
                    <Icon
                      icon="lucide:smartphone"
                      className={`h-5 w-5 ${
                        !expanded
                          ? 'text-primary-500'
                          : 'text-muted-300 dark:text-muted-600'
                      }`}
                    />
                    <div className="relative h-8 w-14 scale-90 rounded-full bg-muted-300">
                      <input
                        type="checkbox"
                        className="peer absolute start-0 top-0 z-10 h-full w-full cursor-pointer opacity-0"
                        checked={expanded}
                        onChange={() => setExpanded(!expanded)}
                      />
                      <div className="absolute start-1 top-1 h-6 w-6 rounded-full bg-white transition-all duration-300 peer-checked:end-1 peer-checked:start-[initial] peer-active:w-7"></div>
                    </div>
                    <Icon
                      icon="lucide:tv-2"
                      className={`h-5 w-5 ${
                        expanded
                          ? 'text-primary-500'
                          : 'text-muted-300 dark:text-muted-600'
                      }`}
                    />
                  </div>
                </div>

                <div className="relative max-w-[345px] overflow-hidden rounded-3xl border border-transparent bg-muted-800 text-sm dark:border-muted-800/40 dark:bg-muted-950 md:ms-0 md:h-[37rem] md:max-w-full">
                  <div className="flex h-full w-full flex-col md:flex-row">
                    <div className="hidden h-full w-16 flex-col border-r border-muted-700/40 md:flex">
                      <div className="flex h-12 w-16 items-center justify-center">
                        <Icon
                          icon="akar-icons:vscode-fill"
                          className="h-6 w-6 text-primary-500"
                        />
                      </div>
                      <div className="flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:file" className="h-5 w-5" />
                      </div>
                      <div className="flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:search" className="h-5 w-5" />
                      </div>
                      <div className="flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:git-branch" className="h-5 w-5" />
                      </div>
                      <div className="flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:bug" className="h-5 w-5" />
                      </div>
                      <div className="flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:grid-2x2" className="h-5 w-5" />
                      </div>
                      <div className="mt-auto flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:user" className="h-5 w-5" />
                      </div>
                      <div className="mb-4 flex h-12 w-16 items-center justify-center text-muted-400/80">
                        <Icon icon="lucide:settings" className="h-5 w-5" />
                      </div>
                    </div>

                    <div className="w-full max-w-[calc(100%_-_454px)] grow md:max-w-full">
                      <div className="flex h-12 w-full items-center gap-2 border-b border-muted-700/40 px-6 dark:border-muted-800/40">
                        <Icon icon="logos:react" className="h-4 w-4" />
                        <span className="font-code text-xs tracking-tighter text-gray-300">
                          ProfileCard.tsx
                        </span>
                      </div>
                      <div className="relative hidden h-[calc(100%_-_48px)] w-full select-none ps-6 pt-6 md:block">
                        <pre
                          className="language-jsx !-mt-11 !overflow-hidden !bg-transparent"
                          tabIndex={0}
                        >
                          <code className="language-jsx">{code}</code>
                        </pre>
                        <div className="absolute -bottom-8 start-0 h-20 w-full bg-muted-800 blur-xl dark:bg-muted-950"></div>
                      </div>
                    </div>
                    <div
                      className={`static end-0 top-0 h-full shrink-0 rounded-3xl bg-muted-800 p-2 shadow-xl shadow-muted-900/60 transition-all duration-300 md:absolute md:z-10
                        ${expanded ? 'md:w-[740px]' : 'md:w-[390px]'}
                      `}
                    >
                      <div className="flex h-full w-full items-center justify-center rounded-2xl bg-muted-100 p-4 dark:bg-muted-900 md:px-8">
                        <LandingThemedCard
                          expanded={expanded}
                          variant={activeTab}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingComponents;
