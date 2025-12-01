import React, { Suspense } from 'react';
import './App.css';

// Lazy load remote components
const About = React.lazy(() => import('remoteApp/About'));
const Projects = React.lazy(() => import('remoteApp/Projects'));
const Contact = React.lazy(() => import('remoteApp/Contact'));

function App() {
  return (
    <div className="App">
      <header className="main-header">
        <nav className="container">
          <div className="logo">Sudipta's Portfolio</div>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <div className="hero">
          <div className="container">
            <h1>Sudipta Chakraborty</h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--primary-color)', marginBottom: '1rem' }}>
              Azure Cloud Developer | Cloud Solution Engineer | Generative AI Developer
            </p>
            <p>Building enterprise cloud-native applications & AI solutions.</p>
          </div>
        </div>

        <Suspense fallback={<div className="loading">Loading About...</div>}>
          <About />
        </Suspense>

        <Suspense fallback={<div className="loading">Loading Projects...</div>}>
          <Projects />
        </Suspense>

        <Suspense fallback={<div className="loading">Loading Contact...</div>}>
          <Contact />
        </Suspense>
      </main>

      <footer className="main-footer">
        <div className="container">
          <p>&copy; 2025 My Portfolio. Built with Micro Frontends.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
