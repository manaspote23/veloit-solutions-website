import React from 'react';
import Hero from '../sections/Hero/Hero';
import About from '../sections/About/About';
import Services from '../sections/Services/Services';
import Projects from '../sections/Projects/Projects';
import TechStack from '../sections/TechStack/TechStack';
import Careers from '../sections/Careers/Careers';
import Contact from '../sections/Contact/Contact';

function Home() {
    return (
        <main>
            <Hero />
            <About />
            <Services />
            <Projects />
            <TechStack />
            <Careers />
            <Contact />
        </main>
    );
}

export default Home;
