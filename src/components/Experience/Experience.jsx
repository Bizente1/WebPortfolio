import "./Experience.css"
import { useState } from "react";
import { jobs } from "./JobPhotos/Experience";


function Experience() {
    const [index, setIndex] = useState(0);

    const total = jobs.length;
    const current = jobs[index];

    const goPrev = () => setIndex((index - 1 + total) % total);
    const goNext = () => setIndex((index + 1) % total);
    return (
        <section className="section">
            <div className="container">
                <img id="me-photos" key={current.id} src={current.src} alt={current.alt} />
                <button className="arrow arrow-left" onClick={goPrev} aria-label="Previous photo">
                &#10094;
                </button>
                <button className="arrow arrow-right" onClick={goNext} aria-label="Next photo">
                &#10095;
                </button>
            </div>
        </section>
    );
}

export default Experience;