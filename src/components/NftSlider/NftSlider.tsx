'use client';

import { useGetNftsQuery } from "@/lib/store";
import styles from './NftSlider.module.scss';
import { NftCard } from "./NftCard";
import { useCallback, useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import gsap from "gsap";

export const NftSlider: React.FC = () => { 
	const { data: nfts, isLoading, isError } = useGetNftsQuery()
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const swiperRef = useRef<SwiperType | null>(null)
  const [isBeginning, setIsBeginning] = useState(true)
  const [isEnd, setIsEnd] = useState(false)

  const titleRef = useRef<HTMLHeadingElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  
  useEffect(() => {
    if (!isLoading && nfts && nfts.length > 0) {
      const ctx = gsap.context(() => {
        if (titleRef.current) {
          gsap.fromTo(
            titleRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          )
        }

        const validCards = cardsRef.current.filter(Boolean)
        if (validCards.length > 0) {
          gsap.fromTo(
            validCards,
            { opacity: 0, y: 50 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.1,
              ease: 'power3.out',
              delay: 0.3,
            }
          )
        }
      }, sectionRef)

      return () => ctx.revert()
    }
  }, [isLoading, nfts])
  
  const handleSlideChange = useCallback((swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning)
    setIsEnd(swiper.isEnd)
  }, [])

  const handlePrev = useCallback(() => {
    swiperRef.current?.slidePrev()
  }, [])

  const handleNext = useCallback(() => {
    swiperRef.current?.slideNext()
  }, [])

	const setCardRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      cardsRef.current[index] = el
    },
    []
  )

  if (isError) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.error}>
            <p>Failed to load NFTs. Please try again later.</p>
          </div>
        </div>
      </section>
    );
	}
	
	return (
		<section className={styles.section} ref={sectionRef}>
			<div className={styles.container}>
        <h2 className={styles.title} ref={titleRef}>
          Weekly - Top NFT
				</h2>
				
				
				{isLoading ? (
					<div className={styles.loaderWrapper}>
						<div className={styles.loader}></div>
					</div>
				) : (
					<>
            <div className={styles.sliderWrapper}>
              <Swiper
                modules={[Navigation, Mousewheel]}
                spaceBetween={32}
                slidesPerView='auto'
                onSwiper={(swiper) => {
                  swiperRef.current = swiper
                  setIsBeginning(swiper.isBeginning)
                  setIsEnd(swiper.isEnd)
                }}
                onSlideChange={handleSlideChange}
                mousewheel={true}
                grabCursor={true}
                breakpoints={{
                  1024: { spaceBetween: 40 }
                }}
                className={styles.swiper}
              >
                {nfts?.map((nft, index) => (
                  <SwiperSlide  key={nft.id} className={styles.slide}>
                    <NftCard data={nft} ref={setCardRef(index)} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
              
            <div className={styles.navigation}>
              <button
                className={`${styles.navButton} ${isBeginning ? styles.disabled : ''}`}
                onClick={handlePrev}
                disabled={isBeginning}
                aria-label="Previous slide"
              >
                <ArrowIcon direction="left" />
              </button>
              <div className={styles.navDivider}></div>
              <button
                className={`${styles.navButton} ${isEnd ? styles.disabled : ''}`}
                onClick={handleNext}
                disabled={isEnd}
                aria-label="Next slide"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
					</>
        )}
        	</div>
		</section>
	);
}

interface ArrowIconProps {
  direction?: 'left' | 'right'
  size?: number
  className?: string
}

export const ArrowIcon: React.FC<ArrowIconProps> = ({
  direction = 'left',
  size = 14,
  className
}) => {
  return (
    <svg
      width={size}
      height={(size * 9) / 14}
      viewBox="0 0 14 9"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{
        transform: direction === 'right' ? 'rotate(180deg)' : 'none'
      }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.90906 0.265207C4.50324 -0.109399 3.87058 -0.0840962 3.49597 0.321722L0.265199 3.82168C-0.0883982 4.20474 -0.0884019 4.79518 0.265192 5.17824L3.49597 8.67828C3.87057 9.08411 4.50323 9.10942 4.90905 8.73481C5.31487 8.36021 5.34018 7.72755 4.96558 7.32173L3.28397 5.49997L13 5.49997C13.5523 5.49997 14 5.05225 14 4.49997C14 3.94768 13.5523 3.49997 13 3.49997L3.284 3.49997L4.96557 1.67829C5.34018 1.27247 5.31487 0.639813 4.90906 0.265207Z"
        fill="currentColor"
      />
    </svg>
  )
}
