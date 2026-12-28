function NavBar() {
    return (
        <nav className="sticky top-0 z-50 flex flex-col items-center justify-between gap-m border-b border-neutral-200 bg-[#f1ece4]/90 px-l py-m text-center backdrop-blur-sm sm:flex-row sm:text-left">
            <h2 className="m-0 text-[clamp(1rem,0.85rem+1vw,1.5rem)]">
                <a href="#top" className="font-bold text-neutral-800 no-underline">
                    Hi! I'm Bisente Deleon-Oronia
                </a>
            </h2>
            <ul className="flex flex-wrap justify-center gap-m">
                {[
                    ["#hero", "About"],
                    ["#projects", "Projects"],
                    ["#experience", "Experience"],
                    ["#contact", "Contact"],
                ].map(([href, label]) => (
                    <li key={href}>
                        <a href={href} className="text-neutral-600 no-underline hover:text-neutral-800">
                            {label}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default NavBar;
