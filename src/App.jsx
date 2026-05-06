import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";
import Footer from "./components/Footer";

function App() {
  const isProjectPage = window.location.pathname.startsWith("/projects/");

  return (
    <>
      <Navbar />
      {isProjectPage ? <ProjectDetail /> : <Home />}
      <Footer />
    </>
  );
}

export default App;