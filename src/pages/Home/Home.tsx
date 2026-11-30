import { useEffect, useState } from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { experiences, projects, profile, skillGroups, education } from './portfolio';
import './Home.css';

const navigation = [['Experiências', '#experience'], ['Projetos', '#projects'], ['Sobre', '#about'], ['Contato', '#contact']] as const;

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Pular para o conteúdo</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="wordmark" href="#home" aria-label="Pedro Rodrigues, início">pedro<span>.</span></a>
          <button id="menu-toggle" className="menu-toggle" type="button" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <CloseIcon /> : <MenuIcon />}</button>
          <nav id="main-navigation" className={`navigation ${menuOpen ? 'is-open' : ''}`} aria-label="Navegação principal">
            {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-resume" href={profile.resume} target="_blank" rel="noopener noreferrer">Currículo</a>
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section className="hero shell" id="home" aria-labelledby="hero-title">
          <div className="hero-topline"><span>Pedro Rodrigues / Desenvolvedor Full Stack</span><span className="opportunity"><i />React · Node.js · TypeScript</span></div>
          <div className="hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">Da ideia<br />ao software<br /><span>em produção.</span></h1>
              <p className="hero-description">Sou Pedro Rodrigues. Desenvolvo aplicações web com <strong>React, Node.js e TypeScript</strong>, conectando interfaces, APIs e dados para construir soluções de ponta a ponta.</p>
              <div className="hero-actions"><a className="button button-primary" href="#experience">Explorar experiências</a><a className="text-link" href={profile.resume} target="_blank" rel="noopener noreferrer">Ver currículo</a></div>
            </div>
            <div className="system-visual" role="img" aria-label="Ilustração conceitual de uma aplicação: interface, API e banco de dados conectados. Não representa a arquitetura de um projeto específico.">
              <div className="visual-heading"><span>FULL STACK / VISÃO DE SISTEMA</span><span className="visual-plus">+</span></div>
              <div className="system-stage stage-interface"><span className="stage-type">INTERFACE</span><div className="interface-window"><div className="window-toolbar"><i /><i /><i /></div><div className="window-body"><div className="window-sidebar"><b /><b /><b /></div><div className="window-content"><div className="skeleton-line" /><div className="skeleton-line short" /><div className="mini-panels"><i /><i /><i /></div><div className="mini-chart"><i /><i /><i /><i /><i /><i /><i /></div></div></div></div><span className="stage-caption">React · TypeScript</span></div>
              <div className="system-connection"><span /><small>requisição / resposta</small></div>
              <div className="system-stage stage-api"><span className="stage-type">APLICAÇÃO</span><div className="api-content"><span className="code-braces">{'{ }'}</span><div><strong>API & regras de negócio</strong><span>Node.js · Express</span></div></div></div>
              <div className="system-connection"><span /><small>persistência</small></div>
              <div className="system-stage stage-data"><span className="stage-type">DADOS</span><div className="data-content"><span className="database-icon" /><div><strong>Banco de dados</strong><span>PostgreSQL</span></div><span className="data-lines">≡</span></div></div>
              <div className="visual-footer"><span>INTERFACE / LÓGICA / PERSISTÊNCIA</span><span>Ilustração conceitual</span></div>
            </div>
          </div>
          <div className="hero-bottom"><span>Software pensado além da interface.</span><div><a href={profile.github} target="_blank" rel="noopener noreferrer"><GitHubIcon fontSize="small" />GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon fontSize="small" />LinkedIn</a></div></div>
        </section>
        <section className="experience-section section-pad" id="experience" aria-labelledby="experience-title"><div className="shell">
          <div className="section-heading"><div><span className="eyebrow">EXPERIÊNCIAS EM DESTAQUE</span><h2 id="experience-title">Construindo software.<br /><span>Resolvendo problemas reais.</span></h2></div><p>Desenvolvimento de produtos de software, integração de sistemas e manutenção de aplicações em produção.</p></div>
          <div className="experience-list">{experiences.map((experience) => <article className={`experience-feature ${experience.id}`} key={experience.id}>
            <div className="experience-identity"><div className="experience-meta"><span>{experience.category}</span><span className="status">{experience.status}</span></div><h3>{experience.name}</h3><p className="experience-subtitle">{experience.subtitle}</p><div className="experience-footnote"><span>{experience.period}</span><span>{experience.access}</span></div></div>
            <div className="experience-body"><p className="experience-summary">{experience.summary}</p><h4>{experience.detailTitle}</h4><ul className="contribution-list">{experience.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="tech-list" aria-label="Tecnologias contextualizadas">{experience.techs.map((tech) => <span key={tech}>{tech}</span>)}</div><details className="experience-details"><summary>Conhecer o contexto técnico</summary><div className="details-content">{experience.context.map((item) => <div key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}{experience.link && <a className="text-link" href={experience.link} target="_blank" rel="noopener noreferrer">Site institucional</a>}</div></details></div>
          </article>)}</div>
        </div></section>
        <section className="projects-section shell section-pad" id="projects" aria-labelledby="projects-title">
          <div className="section-heading"><div><span className="eyebrow">REPERTÓRIO TÉCNICO</span><h2 id="projects-title">Outras formas<br />de resolver.</h2></div><p>Aplicações, ferramentas e sistemas que conectam desenvolvimento web, integração e qualidade de software.</p></div>
          <div className="project-list">{projects.filter((project) => project.published).map((project) => <article className="project-entry" key={project.name}><div className="project-category">{project.category}</div><div className="project-content"><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.techs.join(' / ')}</div></div><span className="project-scope">{project.scope}</span></article>)}</div>
          <p className="project-note">Nos projetos colaborativos, o escopo da equipe e a minha contribuição são apresentados separadamente.</p>
        </section>
        <section className="approach-section section-pad" aria-labelledby="approach-title"><div className="shell approach-layout"><div><span className="eyebrow">COMO ENCARO O DESENVOLVIMENTO</span><h2 id="approach-title">A interface é<br />só uma parte.</h2><p>Atuo conectando interface, lógica de negócio e dados, com atenção à organização do código, à integração e à entrega.</p></div><div className="approach-items"><article><span className="approach-symbol" aria-hidden="true">{'< />'}</span><h3>Produto & integração</h3><p>Conectar interfaces, serviços e dados, considerando o problema que a aplicação precisa resolver.</p></article><article><span className="approach-symbol" aria-hidden="true">{'{ }'}</span><h3>Estrutura & manutenção</h3><p>Organizar o código e compreender decisões de arquitetura para facilitar a evolução do software.</p></article><article><span className="approach-symbol" aria-hidden="true">[ ✓ ]</span><h3>Qualidade & entrega</h3><p>Considerar testes, documentação e implantação como parte do desenvolvimento.</p></article></div></div></section>
        <section className="about-section shell section-pad" id="about" aria-labelledby="about-title"><div className="about-intro"><span className="eyebrow">SOBRE MIM</span><h2 id="about-title">Pedro Rodrigues.<br /><span>Desenvolvimento de ponta a ponta.</span></h2><p>Sou desenvolvedor Full Stack com foco em JavaScript e TypeScript. Minha atuação reúne aplicações web, APIs, bancos de dados e integração entre serviços. Trabalho com React e Node.js na construção e manutenção de produtos, considerando arquitetura, qualidade e implantação ao longo do desenvolvimento.</p><a className="text-link" href={profile.resume} target="_blank" rel="noopener noreferrer">Consultar currículo completo</a></div><div className="about-columns"><div className="education"><h3>Formação</h3>{education.map((item) => <article key={item.school}><span>{item.period}</span><h4>{item.course}</h4><p>{item.school}</p></article>)}</div><div className="skills"><h3>Tecnologias em contexto</h3>{skillGroups.map((group) => <article key={group.name}><h4>{group.name}</h4><p>{group.technologies}</p><span>{group.context}</span></article>)}</div></div></section>
        <section className="contact-section" id="contact" aria-labelledby="contact-title"><div className="shell"><div className="contact-top"><span className="eyebrow">VAMOS CONVERSAR</span><span>Desenvolvimento web & integração de sistemas</span></div><div className="contact-main"><h2 id="contact-title">Vamos construir<br /><span>a próxima solução.</span></h2><a className="button button-light" href={`mailto:${profile.email}`}>Entrar em contato</a></div><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a><footer className="footer"><span>© {new Date().getFullYear()} Pedro Rodrigues</span><span>Feito com React & TypeScript</span><div><a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="#home">Voltar ao início</a></div></footer></div></section>
      </main>
    </div>
  );
};

export default Home;
