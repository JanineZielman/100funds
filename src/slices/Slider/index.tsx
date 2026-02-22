'use client'
import { FC, useState } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import styles from "./index.module.scss";

export type SliderProps = SliceComponentProps<Content.SliderSlice>;

const Slider: FC<SliderProps> = ({ slice }) => {
  const totalSlides = slice.primary.slides.length;
  const maxSlidesToShow = Number(slice.primary.slides_to_show) || 3;

  const desktopSlides = Math.min(maxSlidesToShow, totalSlides);

  const [currentSlidesPerView, setCurrentSlidesPerView] = useState(1);

  const canSlide = totalSlides > currentSlidesPerView;
  const shouldCenterSlides = totalSlides <= 2;

  const duplicatedSlides =
    canSlide && totalSlides < currentSlidesPerView * 2
      ? [...slice.primary.slides, ...slice.primary.slides]
      : slice.primary.slides;

  const handleSwiperUpdate = (swiper: SwiperType) => {
    const spv = Number(swiper.params.slidesPerView) || 1;
    setCurrentSlidesPerView(spv);
  };

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className={`${styles.slider} slides-${desktopSlides} slides crop-${slice.primary.crop}`}
    >
      {slice.primary.title && <h2>{slice.primary.title}</h2>}

      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={10}
        slidesPerView={desktopSlides}
        centeredSlides={shouldCenterSlides}
        loop={canSlide}
        speed={1200}
        autoplay={
          canSlide
            ? {
              delay: 4000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }
            : false
        }
        allowTouchMove={canSlide}
        simulateTouch={canSlide}
        watchOverflow={true}

        breakpoints={{
          0: { slidesPerView: Math.min(1, totalSlides) },
          600: { slidesPerView: Math.min(2, totalSlides) },
          1024: { slidesPerView: desktopSlides },
        }}

        onInit={handleSwiperUpdate}
        onBreakpoint={handleSwiperUpdate}
      >
        {duplicatedSlides.map((item, i) => (
          <SwiperSlide key={i} className={styles.slide}>
            <PrismicNextImage field={item.image} />
            {item.caption && (
              <div className={styles.caption}>
                <PrismicRichText field={item.caption} />
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Slider;