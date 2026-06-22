import { useState } from "react";
import GiftBox from "./components/GiftBox";
import HeroSection from "./components/HeroSection";
import MemoryGallery from "./components/MemoryGallery";
import LoveLetter from "./components/LoveLetter";
import SpecialReasons from "./components/SpecialReasons";
import FinalMessage from "./components/FinalMessage";
import FloatingHearts from "./components/FloatingHearts";

function App() {
  const [opened, setOpened] = useState(false);

  return (
  <div className="min-h-screen overflow-hidden relative">

  <div
    className="
      absolute inset-0
      bg-linear-to-br
      from-[#FFD6E8]
      via-[#F5F0FF]
      to-[#D8F3FF]
    "
  />

  <div
    className="
      absolute
      top-0
      left-0
      w-125
      h-125
      bg-pink-300/30
      rounded-full
      blur-[120px]
    "
  />

  <div
    className="
      absolute
      bottom-0
      right-0
      w-125
      h-125
      bg-purple-300/30
      rounded-full
      blur-[120px]
    "
  />

  <div className="relative z-10">
    <FloatingHearts />

    {!opened ? (
      <GiftBox onOpen={() => setOpened(true)} />
    ) : (
      <>
        <HeroSection />
        <MemoryGallery />
        <LoveLetter />
        <SpecialReasons />
        <FinalMessage />
      </>
    )}
  </div>

</div>
  );
}

export default App;