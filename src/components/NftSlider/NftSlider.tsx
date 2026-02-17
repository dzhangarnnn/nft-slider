'use client';

import { useGetNftsQuery } from "@/lib/store";
import styles from './NftSlider.module.scss';
import { NftCard } from "./NftCard";
import { useCallback, useRef } from "react";

export const NftSlider: React.FC = () => { 
	const { data: nfts, isLoading, isError = true } = useGetNftsQuery()

	const cardsRef = useRef<(HTMLDivElement | null)[]>([])

	const setCardRef = useCallback(
	(index: number) => (el: HTMLDivElement | null) => {
		cardsRef.current[index] = el;
	},
	[]
)

	console.log(nfts)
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
		<section className={styles.section}>
			<div className={styles.container}>
        <h2 className={styles.title}>
          Weekly - Top NFT
				</h2>
				
				
				{isLoading ? (
					<div className={styles.loaderWrapper}>
						<div className={styles.loader}></div>
					</div>
				) : (
					<>
						<div className={styles.sliderWrapper}>
							{nfts?.map((nft, index) => (
								<NftCard data={nft} ref={setCardRef(index)} key={nft.id}/>
							))}
						</div>
					</>
				)}
			</div>
		</section>
	);
}