import Header from "./components/Header"
import ProjectCard from "./components/ProjectCard"
import { projects } from "./projects";

function App() {
  return (
    <div>
      <Header />
      <main>
        {projects.map((p) => (
          <ProjectCard key={p.id} title={p.title} description={p.description} />     
        ))}
      </main>
    </div>
  );
}

export default App;