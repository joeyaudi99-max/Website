import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEO from '../components/SEO';
import PortfolioBrowser from '../components/portfolio/PortfolioBrowser';
import Timeline from '../components/about/Timeline';
import { featuredPortfolioIds, portfolioItems } from '../data/portfolioData';
import styles from './Portfolio.module.css';
import homeStyles from './Home.module.css';

const Work: React.FC = () => {
  useScrollAnimation();

  const orderedItems = useMemo(() => {
    const featured = featuredPortfolioIds
      .map(id => portfolioItems.find(item => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
    const rest = portfolioItems.filter(item => !featuredPortfolioIds.includes(item.id));
    return [...featured, ...rest];
  }, []);

  return (
    <div className={styles.page}>
      <SEO
        title="Work"
        description="Selected work and the rest of it. Events, video, photography, and school projects by Joey Audi."
      />
      <div className="container">
        <h1 className="section-title">Work</h1>
        <div className={styles.portfolioIntro}>
          <p>
            Work from professional projects and academic assignments in audiovisual production, event branding, video, and 3D rendering. The first four are also on the front page.
          </p>
        </div>

        <PortfolioBrowser items={orderedItems} />

        <p className={homeStyles.moreLink}>
          <a href="https://www.instagram.com/joeyaudi2/" target="_blank" rel="noopener noreferrer">
            Follow my work on Instagram
          </a>
        </p>

        <section className={homeStyles.section} id="background" aria-labelledby="background-title">
          <h2 id="background-title" className="section-title">Background</h2>
          <div className={styles.portfolioIntro}>
            <p>
              Roles and studies, from recent work back through film school and earlier experience.
            </p>
          </div>
          <Timeline />
          <p className={homeStyles.moreLink}>
            <Link to="/#contact">Email me</Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default Work;
