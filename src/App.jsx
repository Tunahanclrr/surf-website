import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Gallery from './components/Gallery';
import Weather from './components/Weather';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="bg-ocean-950 min-h-screen font-body text-white">
      <Navbar />
      <main>
        <Hero />
        <Experience />
        <About />
        <Gallery />
        <Weather />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
