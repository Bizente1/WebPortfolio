import { Children, useState } from "react";
import ArrowButton from "./ArrowButton";

// Peek carousel: the current card sits in the middle, its neighbours peek in
// blurred from both sides, and cards slide into place when you move.
// Use it inside <Sections> (it pulls itself out past the section's side padding).
//
// Give it the cards as children, each with a unique key:
//   <Carousel aspect={5 / 7}>
//     {projectList.map((p) => <ProjectCard key={p.id} ... className="h-full" />)}
//   </Carousel>
//
// Props
//   aspect      card shape as width / height: 5/7 = upright, 7/5 = wide, 1 = square
//   widthVw     largest card width, as % of the screen width
//   maxWidth    largest card width, as any CSS length
//   heightVh    largest card height, as % of the screen height
//   itemLabel   word used in the arrows' screen-reader labels ("Next project")
function Carousel({
    children,
    aspect = 5 / 7,
    widthVw = 80,
    maxWidth = "56rem",
    heightVh = 60,
    itemLabel = "item",
}) {
    const [index, setIndex] = useState(0);
    const cards = Children.toArray(children);
    const total = cards.length;

    if (total === 0) return null;

    const goPrev = () => setIndex((index - 1 + total) % total);
    const goNext = () => setIndex((index + 1) % total);

    // The card is as wide as the tightest of the three limits, and the
    // aspect ratio then decides its height.
    const cardWidth = `min(${widthVw}vw, ${maxWidth}, calc(${heightVh}dvh * ${aspect}))`;

    return (
        <div>
            <div className="relative -mx-gutter overflow-hidden py-m">
                <div className="relative mx-auto" style={{ width: cardWidth, aspectRatio: aspect }}>
                    {cards.map((card, i) => {
                        // How many steps this card is from the current one, wrapped
                        // so the far end of the list counts as "just behind".
                        let offset = (i - index + total) % total;
                        if (offset > total / 2) offset -= total;

                        const isCurrent = offset === 0;
                        const isHidden = Math.abs(offset) > 1;
                        const position = Math.max(-2, Math.min(2, offset));

                        return (
                            <div
                                key={card.key}
                                inert={!isCurrent}
                                className={`absolute inset-0 transition-[transform,opacity,filter] duration-500 ease-out ${
                                    isCurrent ? "z-10" : "blur-sm select-none"
                                } ${isHidden ? "opacity-0" : isCurrent ? "opacity-100" : "opacity-60"}`}
                                style={{
                                    transform: `translateX(calc(${position} * (100% + var(--spacing-l)))) scale(${isCurrent ? 1 : 0.9})`,
                                }}
                            >
                                {card}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="mt-s flex items-center justify-center gap-m">
                <ArrowButton direction="prev" label={`Previous ${itemLabel}`} onClick={goPrev} />
                <p className="min-w-[4ch] text-center text-fluid--1 text-[#f1ece4]/80 tabular-nums">
                    {index + 1} / {total}
                </p>
                <ArrowButton direction="next" label={`Next ${itemLabel}`} onClick={goNext} />
            </div>
        </div>
    );
}

export default Carousel;
