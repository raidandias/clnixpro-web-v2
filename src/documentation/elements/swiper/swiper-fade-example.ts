const example = `
import * as React from "react";
import Image from "next/image";

import { Pagination, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

import Avatar from "@/components/elements/base/avatar/Avatar";
import Card from "@/components/elements/base/card/Card";
import Tag from "@/components/elements/base/tag/Tag";
import SwiperNavigation from "@/components/elements/addons/swiper/SwiperNavigation";

const content = [
  {
    img: "/img/ui/12.png",
    date: "Oct 29, 2023",
    title: "Social network components",
    content:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid enim quidem ipsum quos corrupti totam ullam nam, amet, quam dolores saepe assumenda adipisci tenetur, sunt minima et porro unde excepturi?",
    author: {
      name: "Josh Meyers",
      img: "/img/avatars/15.svg",
      role: "UI/UX Designer",
    },
  },
  {
    img: "/img/ui/9.png",
    date: "Nov 4, 2023",
    title: "Elegant blog UI components",
    content:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid enim quidem ipsum quos corrupti totam ullam nam, amet, quam dolores saepe assumenda adipisci tenetur, sunt minima et porro unde excepturi?",
    author: {
      name: "Kendra Wilson",
      img: "/img/avatars/10.svg",
      role: "UI/UX Designer",
    },
  },
  {
    img: "/img/ui/13.png",
    date: "Nov 6, 2023",
    title: "Fresh and colorful web components",
    content:
      "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aliquid enim quidem ipsum quos corrupti totam ullam nam, amet, quam dolores saepe assumenda adipisci tenetur, sunt minima et porro unde excepturi?",
    author: {
      name: "Anna Lopez",
      img: "/img/avatars/24.svg",
      role: "UI/UX Designer",
    },
  },
];

export default function SwiperFade() {
  return (
    <div className="w-full max-w-2xl pb-10 xl:mx-auto">
      <h1 className="mb-[2rem] text-center text-[3rem] font-bold"></h1>
      <Swiper
        modules={[Pagination, EffectFade]}
        effect={"fade"}
        loop={true}
        spaceBetween={30}
        className="fade relative"
      >
        {content.map((p, index) => {
          return (
            <SwiperSlide className="relative" key={index}>
              <div className="relative">
                <Image
                  src={p.img}
                  className="w-full"
                  alt=""
                  width={800}
                  height={600}
                />
                <div className="absolute end-4 top-4">
                  <Tag shape="full">{p.date}</Tag>
                </div>
              </div>
              <div className="hidden md:block absolute inset-x-0 bottom-0 mb-6 px-6">
                <Card color="contrast" shadow="flat" className="p-6 font-sans">
                  <div className="space-y-2">
                    <h5 className="text-lg font-medium text-muted-800 dark:text-muted-100">
                      {p.title}
                    </h5>
                    <p className="text-sm text-muted-500 dark:text-muted-100">
                      {p.content}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <Avatar src={p.author.img} alt="" size="xxs" />
                    <div>
                      <p className="text-sm font-medium leading-tight text-muted-800 dark:text-muted-100">
                        {p.author.name}
                      </p>
                      <span className="block text-xs text-muted-400">
                        {p.author.role}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            </SwiperSlide>
          );
        })}
        <SwiperNavigation />
      </Swiper>
    </div>
  );
}
`;

export default example;
