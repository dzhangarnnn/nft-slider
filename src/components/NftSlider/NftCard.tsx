'use client';

import type { NftCard as NftCardType } from '@/types';
import { forwardRef } from 'react';
import styles from './NftCard.module.scss';
import Image from 'next/image';
import { NFT_IMAGES } from '@/lib/store/nftsApi';
import { Timer } from './Timer';
import { Button } from '../ui';


interface NftCardProps {
  data: NftCardType;
}

export const NftCard = forwardRef<HTMLDivElement, NftCardProps>(
	({ data }, ref) => {
		const { name, currentBid, endTime, imageIndex } = data
		const imageSrc = NFT_IMAGES[imageIndex]
		
		return (
			<div className={styles.card} ref={ref}>
				<div className={styles.imageWrapper}>
          <Image
            src={imageSrc}
            alt={name}
            fill
            sizes="(max-width: 375px) 280px, (max-width: 1024px) 260px, 280px"
            className={styles.image}
          />
          <div className={styles.timerWrapper}>
            <Timer endTime={endTime} />
          </div>
        </div>

        <div className={styles.content}>
          <h3 className={styles.name}>{name}</h3>

          <div className={styles.footer}>
            <div className={styles.bid}>
              <span className={styles.bidLabel}>Current bid</span>
              <span className={styles.bidValue}>
                <EthIcon />
                {currentBid}
              </span>
            </div>

            <Button variant="primary">PLACE BID</Button>
          </div>
        </div>
			</div>
		)
	}
)

NftCard.displayName = 'NftCard'

const EthIcon: React.FC = () => (
  <svg
    width="12"
    height="19"
    viewBox="0 0 12 19"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M6 0L0 9.5L6 13L12 9.5L6 0Z" fill="currentColor"/>
    <path d="M0 10.5L6 19L12 10.5L6 14L0 10.5Z" fill="currentColor"/>
  </svg>
);

