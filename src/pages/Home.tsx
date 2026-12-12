import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import YouTube from '../components/sections/YouTube';
import Skills from '../components/sections/Skills';
import Contact from '../components/sections/Contact';

const Home: React.FC = () => (
  <>
    <Hero />
    <About />
    <Experience />
    <Projects />
    <YouTube />
    <Skills />
    <Contact />
  </>
);

export default Home;
