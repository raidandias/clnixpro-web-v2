import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@iconify/react';

import Layout from '@/layouts/Default';
import Avatar from '@/components/elements/base/avatar/Avatar';
import Button from '@/components/elements/base/button/Button';
import DropdownAction from '@/components/elements/base/dropdown-action/DropdownAction';
import ActionItem from '@/components/elements/base/dropdown-action/ActionItem';
import Textarea from '@/components/elements/form/textarea/Textarea';

import PostWrapper from '@/components/pages/forum/post/PostWrapper';

const ForumTopic = () => {
  const [isReplyActive, setReplyActive] = useState(false);

  function toggleReplyBox() {
    setReplyActive(!isReplyActive);
  }
  return (
    <Layout title="Forum Topic" color="muted">
      <main id="forum-topic">
        <div className="mx-auto w-full max-w-5xl">
          <div className="mb-6 flex flex-col items-center justify-between gap-y-4 md:flex-row">
            <div className="flex items-center gap-2">
              <Link
                href="/content-forum-index"
                className="text-muted-800 underline-offset-4 transition-colors duration-300 hover:text-primary-500 hover:underline dark:text-muted-100 dark:hover:text-primary-500"
              >
                <h2 className="font-sans text-xl font-light leading-tight">
                  Home
                </h2>
              </Link>
              <span className="text-xl">/</span>
              <Link
                href="/content-forum-channel"
                className="text-muted-800 underline-offset-4 transition-colors duration-300 hover:text-primary-500 hover:underline dark:text-muted-100 dark:hover:text-primary-500"
              >
                <h2 className="font-sans text-xl font-light leading-tight">
                  Announcements
                </h2>
              </Link>
              <span className="text-xl">/</span>
              <h2 className="font-sans text-xl font-light leading-tight text-muted-800 dark:text-muted-100">
                Topic
              </h2>
            </div>

            <Button
              variant="solid"
              color="default"
              className="w-full md:w-auto"
            >
              <Icon icon="lucide:message-circle" />
              <span>Post Reply</span>
            </Button>
          </div>
          <div className="mt-5 rounded-lg border border-muted-200 bg-muted-100 p-2.5 dark:border-muted-800 dark:bg-muted-950">
            <div className="relative rounded-md border border-muted-200 bg-white p-2.5 dark:border-muted-800 dark:bg-muted-900/60 lg:py-10 ltablet:px-5">
              <div className="mb-4 flex flex-col gap-y-8 border-b border-muted-200 px-2 pb-10 dark:border-muted-800 lg:flex-row lg:items-center lg:px-4 ltablet:flex-row ltablet:items-center ltablet:px-4">
                <h3 className="mt-4 max-w-md font-sans text-xl font-light text-muted-800 dark:text-muted-100 lg:mt-0 ltablet:mt-0">
                  Payment now supports cryptocurrencies and connexions to
                  wallets via Metamask
                </h3>

                <div className="flex items-center gap-8 lg:ms-auto ltablet:ms-auto">
                  <div className="flex items-center gap-8">
                    <div className="flex items-center gap-2">
                      <Avatar
                        size="xs"
                        src="/img/avatars/24.svg"
                        alt="user photo"
                      />
                      <div className="font-sans leading-none">
                        <span className="block text-xs font-medium text-muted-800 dark:text-muted-100">
                          Created
                        </span>
                        <span className="block text-sm text-muted-400">
                          19 days
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Avatar
                        size="xs"
                        src="/img/avatars/10.svg"
                        alt="user photo"
                      />

                      <div className="font-sans leading-none">
                        <span className="block text-xs font-medium text-muted-800 dark:text-muted-100">
                          Last reply
                        </span>
                        <span className="block text-sm text-muted-400">
                          1 day
                        </span>
                      </div>
                    </div>
                  </div>

                  <DropdownAction orientation="end">
                    <ActionItem
                      icon="ph:note-duotone"
                      text="Topic details"
                      subtext="View topic details"
                    />
                    <ActionItem
                      icon="ph:pencil-duotone"
                      text="Reply"
                      subtext="Reply to this topic"
                    />
                    <ActionItem
                      icon="ph:lock-duotone"
                      text="Lock"
                      subtext="Lock this topic"
                    />
                    <ActionItem
                      icon="ph:trash-duotone"
                      text="Delete"
                      subtext="Delete this topic"
                    />
                  </DropdownAction>
                </div>
              </div>

              <div className="my-5 w-full rounded-lg p-4">
                <PostWrapper
                  name="@Anna Lopez"
                  date="Dec 19, at 09:18am"
                  avatar="/img/avatars/24.svg"
                  likes={28}
                  isSharable
                >
                  <p>Hello everyone !</p>
                  <p>
                    I have great news for you all, given you&lsquo;ve been
                    waiting so long for it!
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. At
                    multis se probavit. Is es profecto tu. Venit ad extremum;
                    Praeclare hoc quidem.
                    <a href="http://loripsum.net/" target="_blank">
                      Collatio igitur ista te nihil iuvat.
                    </a>
                    Duo Reges: constructio interrete.
                    <a href="http://loripsum.net/" target="_blank">
                      Id enim natura desiderat.
                    </a>
                    Aliter enim nosmet ipsos nosse non possumus. Zenonis est,
                    inquam, hoc Stoici.
                  </p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Si
                    quae forte-possumus. Ac tamen hic mallet non dolere. Quid
                    ergo hoc loco intellegit honestum? Hic nihil fuit, quod
                    quaereremus.
                  </p>
                  <ul>
                    <li>Duo Reges: constructio interrete.</li>
                    <li>
                      Ego quoque, inquit, didicerim libentius si quid attuleris,
                      quam te reprehenderim.
                    </li>
                    <li>Qui ita affectus, beatum esse numquam probabis;</li>
                    <li>
                      Semper enim ita adsumit aliquid, ut ea, quae prima
                      dederit, non deserat.
                    </li>
                  </ul>
                  <p>Hope you will all enjoy it ! 🎉🎉🎉</p>
                  <div className="mt-6 font-sans text-sm text-muted-400">
                    Edited 1 day ago
                  </div>
                </PostWrapper>
                <PostWrapper
                  name="@Marc Walters"
                  date="Dec 19, at 10:22am"
                  avatar="/img/avatars/11.svg"
                  likes={1}
                >
                  <p>That&lsquo;s great to hear !</p>
                  <p>
                    I have been waiting for so long to be implemented, i can now
                    start wiring things up.
                  </p>
                  <p>Thanks for the awesome job ! 👏👏👏</p>
                </PostWrapper>
                <PostWrapper
                  name="@Howard Stern"
                  date="Dec 19, at 10:41am"
                  avatar="/img/avatars/20.svg"
                  likes={5}
                >
                  <p>That&lsquo;s a real boost for our company. 👌</p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Paria sunt igitur. Nos cum te, M. Rationis enim perfectio
                    est virtus; Philosophi autem in suis lectulis plerumque
                    moriuntur.
                    <a href="http://loripsum.net/" target="_blank">
                      Sed videbimus.
                    </a>
                  </p>
                  <p>
                    Duo Reges: constructio interrete. Res enim concurrent
                    contrariae.
                  </p>
                </PostWrapper>
                <PostWrapper
                  name="@Melany Wright"
                  date="Dec 19, at 10:59am"
                  avatar="/img/avatars/25.svg"
                  likes={11}
                >
                  <p>Finally you did it! 🎉🎉🎉🎉🎉🎉</p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Quid enim possumus hoc agere divinius? Reguli reiciendam;
                    Qualem igitur hominem natura inchoavit? Ratio quidem vestra
                    sic cogit.
                  </p>
                  <p>Thanks Christina!</p>
                </PostWrapper>
                <PostWrapper
                  name="@Maya Piretti"
                  date="Dec 19, at 11:32am"
                  avatar="/img/avatars/2.svg"
                  likes={3}
                >
                  <p>Awesome! 🎉</p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Quid enim possumus hoc agere divinius? Reguli reiciendam;
                    Qualem igitur hominem natura inchoavit? Ratio quidem vestra
                    sic cogit.
                  </p>
                  <p>Don&lsquo;t forget to post some tutorials!</p>
                  <p>Thanks Christina!</p>
                </PostWrapper>
                <PostWrapper
                  name="@Clark Smith"
                  date="Dec 19, at 11:45am"
                  avatar="/img/avatars/3.svg"
                  likes={5}
                >
                  <p>Absolutely fantastic!</p>
                  <p>although, i have a few questions :</p>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nos
                    vero, inquit ille; Ut optime, secundum naturam affectum esse
                    possit. Duo Reges: constructio interrete. Quid de Pythagora?
                  </p>

                  <blockquote className="max-w-[600px] border-l-[5px] border-primary-500 bg-white px-6 py-5 text-muted-400 dark:bg-muted-800">
                    <span className="mb-2 flex items-center gap-1 text-sm font-normal text-muted-800 dark:text-muted-100">
                      <Image
                        src="/img/avatars/24.svg"
                        className="rounded-full"
                        height={32}
                        width={32}
                        alt="user photo"
                      />
                      Anna Lopez said :
                    </span>
                    Sensibus enim ornavit ad res percipiendas idoneis, ut nihil
                    aut non multum adiumento ullo ad suam confirmationem
                    indigerent;
                  </blockquote>

                  <p>
                    Iam contemni non poteris. Quis non odit sordidos, vanos,
                    leves, futtiles? Stoici scilicet. Nam ista vestra: Si
                    gravis, brevis; Tecum optime, deinde etiam cum mediocri
                    amico. Nihil ad rem! Ne sit sane;
                  </p>
                  <p>You Rock! 🎉🎉🎉</p>
                </PostWrapper>
              </div>

              <ul className="pagination flex list-none items-center justify-center gap-2.5">
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <Icon icon="lucide:arrow-left" className="h-4 w-4" />
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary-500 bg-primary-500 p-0 text-white transition-colors duration-300"
                  >
                    <span className="font-sans text-xs">1</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <span className="font-sans text-xs">2</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <span className="font-sans text-xs">...</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-muted-200 bg-white p-0 text-muted-400 transition-colors duration-300 hover:text-primary-500 dark:border-muted-700 dark:bg-muted-800"
                  >
                    <Icon icon="lucide:arrow-right" className="h-4 w-4" />
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className={`reply-box border-fade-grey-2 fixed bottom-0 start-0 h-auto min-h-[300px] w-full border bg-white p-5 transition-all duration-300 dark:border-muted-800 dark:bg-muted-950 md:ms-[320px] md:w-[calc(100%-320px)] ${
            isReplyActive ? 'is-active translate-y-0' : 'translate-y-full'
          }`}
        >
          <div className="box-inner relative h-full w-full">
            <div className="flex">
              <div className="-m-3 mx-auto mb-0 w-full md:w-2/3 md:p-3">
                <form
                  className="reply-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <Textarea
                    id="editor"
                    className="!max-h-[40em] !min-h-[8em]  resize-y !text-muted-400  "
                    name="reply_content"
                  ></Textarea>
                  {/* :placeholder="replyPlaceholder" */}
                  <div className="flex flex-wrap items-center justify-end gap-2 py-4">
                    <Button
                      type="button"
                      onClick={() => toggleReplyBox()}
                      variant="solid"
                      className="dark:hover:!border-muted-800 dark:hover:!text-muted-100"
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => toggleReplyBox()}
                      variant="solid"
                      color="primary"
                      shadow="primary"
                      className=" "
                    >
                      Reply
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
};

export default ForumTopic;
