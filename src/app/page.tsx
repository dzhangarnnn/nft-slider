import { Header } from "@/components/Layout/Header";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.page}>
      <Header />
      <main className={styles.main}>
        Main
      </main>
    </div>
  );
}
