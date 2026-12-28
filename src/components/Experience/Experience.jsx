import { useState } from "react";
import { jobs } from "./JobPhotos/Experience";
import Sections from "../Parts/Sections";
import ArrowButton from "../Parts/ArrowButton";

function Experience() {
    const [index, setIndex] = useState(0);

    const total = jobs.length;
    const current = jobs[index];

    const goPrev = () => setIndex((index - 1 + total) % total);
    const goNext = () => setIndex((index + 1) % total);

    return (
        <Sections id="experience">
            <h2 className="mb-m">Experience</h2>
            {/* arrows float over the photo so they never push it off-screen */}
            <div className="relative">
                <img
                    key={current.id}
                    src={current.src}
                    alt={current.alt}
                    className="h-[clamp(18rem,55dvh,30rem)] w-full rounded-2xl object-cover"
                />
                <ArrowButton
                    direction="prev"
                    label="Previous photo"
                    onClick={goPrev}
                    className="absolute top-1/2 left-2 z-10 -translate-y-1/2"
                />
                <ArrowButton
                    direction="next"
                    label="Next photo"
                    onClick={goNext}
                    className="absolute top-1/2 right-2 z-10 -translate-y-1/2"
                />
            </div>
        </Sections>
    );
}

export default Experience;
