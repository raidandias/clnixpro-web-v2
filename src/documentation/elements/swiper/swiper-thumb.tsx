import React, { useState } from 'react';
import Image from 'next/image';

import { Thumbs } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/thumbs';

import SwiperNavigation from '@/components/elements/addons/swiper/SwiperNavigation';

const images = [
  {
    img: '/img/ui/12.png',
  },
  {
    img: '/img/ui/9.png',
  },
  {
    img: '/img/ui/13.png',
  },
  {
    img: '/img/ui/14.png',
  },
  {
    img: '/img/ui/8.png',
  },
  {
    img: '/img/ui/15.png',
  },
];

export default function SwiperThumbs() {
  const [activeThumb, setActiveThumb] = useState<any>(null);

  return (
    <div className="w-full max-w-2xl xl:mx-auto">
      <div></div>
      <Swiper
        modules={[Thumbs]}
        loop={true}
        slidesPerView={1}
        pagination={{
          clickable: true,
        }}
        grabCursor={true}
        navigation={true}
        thumbs={{
          swiper: activeThumb && !activeThumb.destroyed ? activeThumb : null,
        }}
        className="thumbShow"
      >
        {images.map((p, index) => {
          return (
            <SwiperSlide key={index}>
              <div className="relative">
                <Image
                  src={p.img}
                  className="w-full"
                  alt=""
                  width={800}
                  height={600}
                />
              </div>
            </SwiperSlide>
          );
        })}
        <SwiperNavigation />
      </Swiper>
      <Swiper
        onSwiper={() => {
          setActiveThumb;
        }}
        loop={false}
        grabCursor={true}
        spaceBetween={10}
        slidesPerView={4}
        modules={[Thumbs]}
        className="thumbBtn mt-3"
      >
        {images.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="relative">
              <Image src={item.img} alt="images" width={800} height={600} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
