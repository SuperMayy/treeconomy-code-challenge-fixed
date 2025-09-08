/** @format */

import Head from "next/head";
import Header from "@/components/Header";
import styles from "@/styles/Home.module.css";
// Made the reder logic into a separate component for better readability and to avoid cluttering the main page component
import RenderContent from "@/components/RenderContent";

export default function HomePage() {

  return (
    <>
      <Head>
        <title>Treeconomy - Reforestation Dashboard</title>
        <meta
          name="description"
          content="Monitoring Global Reforestation Efforts"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles.container}>
        <Header />
        <main>
          {/* Changed the html tag from div to a section tag for better semantics/accessibility */}
          <section className={styles.projectsContainer} aria-live="polite">
            {/* Components should only be used in JSX. Don't call them as regular functions. React should call it. */}
            {/* Refactored the rendering logic into a separate function for better readability */}
            <RenderContent />
          </section>
        </main>
      </div>
    </>
  );
}
