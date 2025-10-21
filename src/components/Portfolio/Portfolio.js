import React from 'react';
import Navbar from '../Navbar/navbar';
import Intro from '../Intro/intro';
import Skills from '../Skills/skills';
import Works from '../Works/works';
import Contact from '../Contact/contact';
import Footer from '../Footer/footer';
import './Portfolio.css';

const Portfolio = () => {
    return (
        <div className="portfolio">
            <Navbar />
            <Intro />
            <Skills />
            <Works />
            <Contact />
            <Footer />
        </div>
    );
};

export default Portfolio;