const example = `
import * as React from "react";
import Image from "next/image";

import { EffectCoverflow, Pagination } from "swiper/modules";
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
    <div className="w-full max-w-5xl lg:mx-auto">
      <Swiper
        modules={[EffectCoverflow, Pagination]}
        effect={"coverflow"}
        loop={true}
        pagination={{
          clickable: true,
        }}
        centeredSlides={true}
        grabCursor={true}
        coverflowEffect={{
          rotate: 0,
          slideShadows: false,
        }}
        breakpoints={{
          0: {
            spaceBetween: 20,
            slidesPerView: 1,
          },
          468: {
            spaceBetween: 20,
            slidesPerView: 2,
          },
          768: {
            spaceBetween: 20,
            slidesPerView: 2,
          },
          1024: {
            spaceBetween: 20,
            slidesPerView: 3,
          },
          1280: {
            spaceBetween: 30,
            slidesPerView: 3,
          },
        }}
      >
        {photos.map((p, index) => {
          return (
            <SwiperSlide key={index}>
              <Image src={p} alt="" width={800} height={600} />
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
`;

export default example;
