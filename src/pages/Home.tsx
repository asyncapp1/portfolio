import React from 'react';
import ResumeHeader from '../components/sections/ResumeHeader';
import Summary from '../components/sections/Summary';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import YouTube from '../components/sections/YouTube';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';

const Home: React.FC = () => (
  <>
    <ResumeHeader />
    <Summary />
    <Experience />
    <Projects />
    <YouTube />
    <Skills />
    <Education />
  </>
);

export default Home;
