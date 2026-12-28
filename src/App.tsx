import { lazy, Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Work from "./components/Work";
import Services from "./components/Services";
import Stack from "./components/Stack";
import ClientWork from "./components/ClientWork";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

// The globe library is large, so it loads in its own file.
const Location = lazy(() => import("./components/Location"));

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Work />
        <Services />
        <Stack />
        <Suspense fallback={<div id="location" className="min-h-[1180px]" />}>
          <Location />
        </Suspense>
        <ClientWork />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
