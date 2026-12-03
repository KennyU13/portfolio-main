import "./assets/css/index.css";
import Experience from "./pages/Experience/Experience";
import Contact from "./pages/Contact/Contact";
import Projects from "./pages/Projects/Projects";
import Header from "./pages/Header/Header";
import Hero from "./pages/Hero/Hero";
import Skills from "./pages/Skills/Skills";
import Education from "./pages/Education/Education";
import { portfolioRoutes } from "./routes";

import { Route, Routes } from "react-router-dom";

export default function App() {
  const isOnePage = false;

  return (
    <>
      <Header />
      {/* Conditional Rendering */}
      {isOnePage ? (
        // One-Page Mode: Render all components together
        <>
          <Hero />
          <Skills />
          <Experience />
          <Education />
          <Contact />
        </>
      ) : (
        // Router Mode: Use routes for navigation
        <Routes>
          <Route path={portfolioRoutes.home} element={<Hero />} />
          <Route path={portfolioRoutes.skills} element={<Skills />} />
          <Route path={portfolioRoutes.experience} element={<Experience />} />
          <Route path={portfolioRoutes.education} element={<Education />} />
          <Route path={portfolioRoutes.contact} element={<Contact />} />
          <Route path={portfolioRoutes.projects} element={<Projects />} />
        </Routes>
      )}
    </>
  );
}
