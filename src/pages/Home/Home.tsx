import InfoBar from '../../components/navbar/InfoBar';
import Footer from '../../components/footer/Footer';
import Spotlight from '../../components/effects/Spotlight';
import Hero from './sections/Hero/Hero';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import { useLanguage } from '../../contexts/LanguageContext';

const Home = () => {
  const { content } = useLanguage();
  return (
    <>
      <a className="skip-link" href="#main">{content.ui.skipToContent}</a>
      <Spotlight />
      <InfoBar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <About />
        <Skills />
      </main>
      <Footer />
    </>
  );
};

export default Home;
