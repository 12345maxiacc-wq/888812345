import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ToolsGrid from '../components/ToolsGrid';
import BlogList from '../components/BlogList';
import Footer from '../components/Footer';

const Home: React.FC = () => {
    return (
        <div>
            <Header />
            <Hero />
            <ToolsGrid />
            <BlogList />
            <Footer />
        </div>
    );
};

export default Home;