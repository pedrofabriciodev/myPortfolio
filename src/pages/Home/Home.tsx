import InfoBar from '../../components/navbar/InfoBar';
import Footer from '../../components/footer/Footer';
import Spotlight from '../../components/effects/Spotlight';
import Hero from './sections/Hero/Hero';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';

const Home = () => (
  <>
    <a className="skip-link" href="#main">Pular para o conteúdo</a>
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

export default Home;
