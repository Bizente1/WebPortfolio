import { useState, useEffect } from "react";
import { mePhotos } from "./Photos/mePhotos";
import Sections from "../Parts/Sections";
import ArrowButton from "../Parts/ArrowButton";
import SectionScrollArrow from "../Parts/SectionScrollArrow";

function Hero() {
  const [index, setIndex] = useState(0);

  const total = mePhotos.length;
  const current = mePhotos[index];

  const goPrev = () => setIndex((index - 1 + total) % total);
  const goNext = () => setIndex((index + 1) % total);

  useEffect(() => {
    const timer = setTimeout(goNext, 10000);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <Sections id="hero" className="relative ">
      <div id="hero-split" className="grid gap-l md:grid-rows-1 md:h-[calc(100dvh-var(--nav-height)-2*var(--spacing-section))] md:grid-cols-2">

        <figure id="my-frame" className="m-0 flex h-[clamp(18rem,55dvh,30rem)] min-w-0 flex-col gap-s rounded-2xl p-m md:h-full">
          <img
             key={current.id}
             src={current.src}
             alt={current.alt}
             className="min-h-0 w-full flex-1 object-contain"/>
          <div className="flex items-center gap-s rounded-2xl bg-[#323533]/95 px-m py-m w-3/4 self-center">
            <ArrowButton direction="prev" label="Previous photo" onClick={goPrev} />
            <figcaption className="min-w-0 flex-1 text-center text-fluid--1 text-white">
              {current.alt}
            </figcaption>
            <ArrowButton direction="next" label="Next photo" onClick={goNext} />
          </div>
        </figure>

        <div className="flex min-w-0 flex-col gap-l">
          <div className="flex flex-1 flex-col gap-s">
            <h2 className="text-[#f1ece4]">About me...</h2>
            <div className="flex-1 rounded-2xl bg-[#323533]/90 p-m text-[#f1ece4]">
              <p>So bascially</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-s">
            <h2 className="text-[#f1ece4]">Checkout my Latest updates!</h2>
            <div className="flex-1 rounded-2xl bg-[#323533]/90 p-m text-[#f1ece4]">
            </div>
          </div>
        </div>
      </div>
      <SectionScrollArrow scrollTo="#projects" label="Projects" />
    </Sections>
  );
}

export default Hero;
