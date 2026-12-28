function ProjectCard({ title, description, className = "", style }) {
    return (
        <article style={style} className={`space-y-s rounded-xl border border-neutral-700 bg-white p-l ${className}`}>
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
}

export default ProjectCard;
