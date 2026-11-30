import Home from './pages/Home/Home';
import LanguageProvider from './contexts/LanguageProvider';

const App = () => (
  <LanguageProvider>
    <Home />
  </LanguageProvider>
);

export default App;
