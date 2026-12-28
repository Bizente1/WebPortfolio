
function SectionScrollArrow({scrollTo, label}) {
    const downArrow = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-6 animate-bounce">
      <path d="m6 9 6 6 6-6" />
    </svg>
    );

    return (
        <a
        href={scrollTo}
        className="absolute bottom-m left-1/2 flex -translate-x-1/2 items-center gap-s text-white/80 no-underline hover:text-white">
        {downArrow}
        <span className="text-fluid--1 font-semibold tracking-widest uppercase">{label}</span>
        {downArrow}
      </a>
    )
}

export default SectionScrollArrow