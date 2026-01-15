'use client';

import { FC, useEffect, useState } from "react";
import { Content, ImageField } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage, PrismicNextLink } from "@prismicio/next";
import styles from "./index.module.scss";

/**
 * Props for `Fonds`.
 */
export type FondsProps = SliceComponentProps<Content.FondsSlice>;

type SliderImage = ImageField;

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

/**
 * Collect all images for a fund:
 * - fund image
 * - linked_fund.home_slider images
 */
const getFundImages = (
  fund: Content.FondsSlice["primary"]["funds"][number]
): SliderImage[] => {
  // Start with the main fund image
  const images: SliderImage[] = [fund.image].filter(Boolean) as SliderImage[];

  // Only proceed if linked_fund exists and has data
  const linkedFund = fund.linked_fund;

  if (linkedFund && "data" in linkedFund && linkedFund.data?.home_slider) {
    const linkedImages: SliderImage[] = linkedFund.data.home_slider
      .map((slide) => slide.image)
      .filter((image): image is SliderImage => Boolean(image));

    images.push(...linkedImages);
  }

  return images;
};


/**
 * Crossfade image slider
 */
const CrossfadeSlider: FC<{ images: SliderImage[] }> = ({ images }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className={styles.crossfadeSlider}>
      {images.map((image, i) => (
        <div
          key={i}
          className={`${styles.slide} ${i === index ? styles.active : ""
            }`}
        >
          <PrismicNextImage field={image} />
        </div>
      ))}
    </div>
  );
};

const Fonds: FC<FondsProps> = ({ slice }) => {
  const totalSquares = 100;
  const funds = slice.primary.funds || [];

  const makeGrid = () =>
    shuffle([
      ...funds,
      ...Array(totalSquares - funds.length).fill(null),
    ]);

  const [shuffledGrid, setShuffledGrid] = useState<
    ReturnType<typeof makeGrid>
  >([]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setShuffledGrid(makeGrid());
    }, 1500);

    return () => clearTimeout(timeout);
  }, [funds]);

  return (
    <section className={styles.grid}>
      {shuffledGrid.map((fund, i) => (
        <div
          key={`cycle-${i}`}
          className={`${styles.square} ${fund ? styles.revealed : styles.empty
            }`}
          style={{ animationDelay: `${i * 0.02}s` }}
        >
          {fund && (
            <div className={styles.fundContent}>
              <PrismicNextLink field={fund.link}>
                <h3>{fund.title}</h3>

                {(() => {
                  const images = getFundImages(fund);

                  return images.length > 1 ? (
                    <CrossfadeSlider images={images} />
                  ) : (
                    <PrismicNextImage field={fund.image} />
                  );
                })()}
              </PrismicNextLink>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};

export default Fonds;
