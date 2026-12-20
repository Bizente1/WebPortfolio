import { useState } from "react";
import { mePhotos } from "./Photos/mePhotos";
import "./Hero.css";

function Hero() {
  const [index, setIndex] = useState(0);

  const total = mePhotos.length;
  const current = mePhotos[index];

  const goPrev = () => setIndex((index - 1 + total) % total);
  const goNext = () => setIndex((index + 1) % total);

  return (
    <section id="hero" className="section">
      <div className="container">
        <article id="my-frame">
          <button className="arrow" onClick={goPrev} aria-label="Previous photo">
            &#10094;
          </button>
          <img  key={current.id} src={current.src} alt={current.alt} />
          <button className="arrow" onClick={goNext} aria-label="Next photo">
            &#10095;
          </button>
        </article>

        <div id="main-sections">
          <section id="about">
            <h2>About me...</h2>
            <p>So basically</p>
          </section>
          <section>
            <h2>Checkout my latest works</h2>
          </section>
        </div>
      </div>
    </section>
  );
}

export default Hero;