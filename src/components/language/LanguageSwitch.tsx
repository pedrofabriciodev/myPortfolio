import { useLanguage } from '../../contexts/LanguageContext';
import './LanguageSwitch.css';

const LanguageSwitch = () => {
  const { language, content, changeLanguage } = useLanguage();
  const nextLanguage = language === 'pt' ? 'en' : 'pt';

  return (
    <button
      type="button"
      className="language-switch"
      aria-label={content.ui.languageSwitchLabel}
      onClick={() => changeLanguage(nextLanguage)}
    >
      <span lang={nextLanguage === 'pt' ? 'pt-BR' : 'en'}>{content.ui.switchLanguage}</span>
    </button>
  );
};

export default LanguageSwitch;
