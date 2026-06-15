const example = `
import * as React from "react";
import Image from "next/image";

import { Scrollbar, Mousewheel, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-coverflow";

const photos = [
  "/img/ui/5.png",
  "/img/ui/7.png",
  "/img/ui/12.png",
  "/img/ui/9.png",
  "/img/ui/13.png",
  "/img/ui/8.png",
  "/img/ui/14.png",
];

export default function CoverFlow() {
  return (
    <div className="w-full max-w-6xl xl:mx-auto">
      <h1 className="mb-[2rem] text-center text-[3rem] font-bold"></h1>
      <Swiper
        modules={[Scrollbar, Mousewheel, Autoplay]}
        loop={true}
        pagination={{ clickable: true }}
        centeredSlides={true}
        grabCursor={true}
        scrollbar={{ draggable: true }}
        mousewheel={{
          invert: false,
        }}
        autoplay={{
          delay: 5000,
          stopOnLastSlide: false,
          disableOnInteraction: false,
        }}
        breakpoints={{
          0: {
            spaceBetween: 0,
            slidesPerView: 1,
          },
          468: {
            spaceBetween: 10,
            slidesPerView: 2,
          },
          768: {
            spaceBetween: 15,
            slidesPerView: 3,
          },
          1024: {
            spaceBetween: 15,
            slidesPerView: 3,
          },
          1280: {
            spaceBetween: 15,
            slidesPerView: 4,
          },
        }}
        className="breakpoint"
      >
        {photos.map((p, index) => {
          return (
            <SwiperSlide key={index}>
              <Image className="" src={p} alt="" width={800} height={600} />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
`;

export default example;
