// Full-screen, scroll-snapping page section with a centered content column.
function Sections({ id, className = "", children }) {
    return (
        <section
            id={id}
            className={`flex min-h-[calc(100dvh-var(--nav-height))] snap-start snap-always flex-col justify-center py-section bg-white/7 backdrop-blur-sm ${className}`}
        >

            <div className="w-full px-gutter">
                {children}
            </div>
        </section>
    );
}

export default Sections;
//<div className="mx-auto w-[min(100%-2*var(--spacing-gutter),var(--container-content))]">