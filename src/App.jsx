import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Contact } from './components/Contact';
import { ExperienceSkills } from './components/ExperienceSkills';
import { CustomCursor } from './components/CustomCursor';

function App() {
  return (
    <React.Fragment>
      <CustomCursor />
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <ExperienceSkills />
      <Contact />
    </React.Fragment>
  );
}

export default App;
