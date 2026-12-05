import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEO from '../components/SEO';
import PortfolioBrowser from '../components/portfolio/PortfolioBrowser';
import Timeline from '../components/about/Timeline';
import { portfolioItems } from '../data/portfolioData';
import styles from './Portfolio.module.css';
import homeStyles from './Home.module.css';

const Work: React.FC = () => {
  useScrollAnimation();

  const groups = useMemo(() => {
    const byId = (ids: string[]) => ids
      .map(id => portfolioItems.find(item => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item));

    const selectedIds = [
      'nokia-arena-operations',
      'minecraft-sitsit',
      'clint-cruise',
      'ioana-model-photoshoot',
      'virtual-production-research'
    ];
    const courseworkIds = [
      'animation-showreel',
      'vfx-drone-test',
      'chocolate-fondant',
      'wine-hack',
      'goodbye-animation',
      'army-classic-animation',
      'crossyroad-characters',
      'martian-hat',
      'post-apocalyptic',
      'photo-manipulation',
      'mountain-environment'
    ];
    const used = new Set([...selectedIds, ...courseworkIds]);
    const leftovers = portfolioItems.filter(item => !used.has(item.id));

    return [
      {
        id: 'selected',
        title: '',
        items: byId(selectedIds)
      },
      {
        id: 'coursework',
        title: 'Coursework and tests',
        items: [...byId(courseworkIds), ...leftovers]
      }
    ];
  }, []);

  return (
    <div className={styles.page}>
      <SEO
        title="Work"
        description="Nokia Arena, student events at CLINT, a portrait session, the thesis, and coursework by Joey Audi."
      />
      <div className="container">
        <h1 className="section-title">Work</h1>
        <div className={styles.portfolioIntro}>
          <p>
            Nokia Arena, the CLINT events, the portrait session, and the thesis. Coursework is after that.
          </p>
        </div>

        {groups.map(group => (
          <section key={group.id} className={group.title ? homeStyles.section : undefined} aria-labelledby={group.title ? group.id : undefined}>
            {group.title ? <h2 id={group.id} className="section-title">{group.title}</h2> : null}
            <PortfolioBrowser items={group.items} />
          </section>
        ))}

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
