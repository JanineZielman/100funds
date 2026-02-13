'use client'
import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps, PrismicRichText } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from 'swiper/modules';

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";

import styles from "./index.module.scss";

export type SliderProps = SliceComponentProps<Content.SliderSlice>;

const Slider: FC<SliderProps> = ({ slice }) => {
  const totalSlides = slice.primary.slides.length;
  const maxSlidesToShow = Number(slice.primary.slides_to_show) || 3;

  const slidesToShow = Math.min(maxSlidesToShow, totalSlides);

  // Duplicate slides manually if totalSlides < slidesToShow*2 for smooth looping
  const duplicatedSlides = totalSlides < slidesToShow * 2
    ? [...slice.primary.slides, ...slice.primary.slides]
    : slice.primary.slides;

  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className={`${styles.slider} slides-${slidesToShow} slides crop-${slice.primary.crop}`}
    >
      {slice.primary.title && <h2>{slice.primary.title}</h2>}

      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={16}
        slidesPerView={slidesToShow}
        centeredSlides={true}
        loop={true}  // always loop
        speed={1200}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        breakpoints={{
          0: { slidesPerView: Math.min(1, totalSlides) },
          600: { slidesPerView: Math.min(2, totalSlides) },
          1024: { slidesPerView: slidesToShow },
        }}
      // navigation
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
