import NavBar from "./components/NavBar/NavBar"
import Hero from "./components/Hero/Hero"
import Projects from "./components/Projects/Projects"
import Experience from "./components/Experience/Experience";
import greenery from "./assests/greenyBG.jpg";

function App() {
  return (
    <>
      <div aria-hidden="true" className="fixed inset-0 -z-10 scale-110 bg-cover bg-center blur-sm " style={{backgroundImage: `url(${greenery})`}} />
      <NavBar />
      <Hero />
      <Projects />
      <Experience />

    </>
  );
}

export default App;