import { useEffect, useState } from "react";
import Loader from "./components/Leader";
import Reveal from "./components/Reveal";
import Nav from "./components/Nav";
import Hero from "./components/Hero2";
import MissionVision from "./components/MissionVision";
import Locations from "./components/Location";
import Footer from "./components/Footer";

export default function App() {
  const [ready, setReady] = useState(false);

  // Start the page animation as the loader begins to fade
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 3500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Loader />
      <Nav />
      <Reveal ready={ready}><Hero /></Reveal>
      <Reveal ready={ready}><MissionVision /></Reveal>
      <Reveal ready={ready}><Locations /></Reveal>
      <Reveal ready={ready}><Footer /></Reveal>
    </>
  );
}