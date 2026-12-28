// Round previous/next button shared by every carousel on the page.
function ArrowButton({ direction, label, onClick, className = "" }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={label}
            className={`grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-white/85 text-neutral-800 shadow transition-colors hover:bg-neutral-800 hover:text-white ${className}`}
        >
            {direction === "prev" ? "\u276E" : "\u276F"}
        </button>
    );
}

export default ArrowButton;
