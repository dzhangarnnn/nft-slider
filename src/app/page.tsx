import { Footer, Header } from "@/components/Layout";
import styles from "./page.module.scss";
import { NftSlider } from "@/components/NftSlider/NftSlider";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        <NftSlider />
      </main>
      <Footer />
    </div>
  );
}
