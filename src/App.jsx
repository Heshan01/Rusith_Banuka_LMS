import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WorkProcess from './components/WorkProcess';
import StudentPortalCTA from './components/StudentPortalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <WorkProcess />
        <StudentPortalCTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
