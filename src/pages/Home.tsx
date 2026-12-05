import React, { lazy, Suspense, useCallback, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SEO from '../components/SEO';
import TypewriterText from '../components/common/TypewriterText';
import GradientText from '../components/common/GradientText';
import StatsCounter from '../components/about/StatsCounter';
import ClientsGrid from '../components/about/ClientsGrid';
import PortfolioBrowser from '../components/portfolio/PortfolioBrowser';
import { highlightStats } from '../data/aboutData';
import { featuredPortfolioIds, portfolioItems } from '../data/portfolioData';
import { staggerContainer, staggerItem } from '../utils/animations';
import styles from './Home.module.css';

const ParticleBackground = lazy(() => import('../components/effects/ParticleBackground'));

const experience = [
  {
    id: 'clint',
    role: 'Vice-Chairman & Event Coordinator',
    place: 'Club International Tampere (CLINT)',
    period: '12/2023 – 12/2025',
    detail: 'Secured €9,000 in annual sponsorships and coordinated 30+ events for up to 600 international students. Led a volunteer team of 30 and managed the full event lifecycle.'
  },
  {
    id: 'paidia',
    role: 'Audiovisual Technician',
    place: 'Paidia, Nokia Arena',
    period: '12/2022 – 05/2023',
    detail: 'Operated audiovisual systems for Nokia Arena\'s gaming hub: 40 high-performance PCs, console stations, and VR equipment, with technical support for 100+ weekly visitors.'
  },
  {
    id: 'onepress',
    role: 'Content Editor (Remote)',
    place: 'Onepress TV',
    period: '07/2024 – 12/2024',
    detail: 'Managed a remote editing pipeline for YouTube, Instagram, TikTok, Facebook, and LinkedIn, delivering 60+ finished videos a month.'
  }
];

const Home: React.FC = () => {
  useScrollAnimation();
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number>();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 75]);

  const featured = useMemo(
    () => featuredPortfolioIds
      .map(id => portfolioItems.find(item => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item)),
    []
  );

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    const target = e.currentTarget;
    if (!target) return;

    rafRef.current = requestAnimationFrame(() => {
      try {
        const rect = target.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const yPos = (e.clientY - rect.top - rect.height / 2) / rect.height;
        setTilt({ x: yPos * 8, y: -x * 8 });
      } catch (error) {
        return;
      }
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    setTilt({ x: 0, y: 0 });
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Joey Audi",
    "jobTitle": "Audiovisual marketing and events",
    "description": "I do audiovisual marketing and events. Video, brand work, and the nights themselves. Based in Tampere.",
    "url": "https://joeyaudi.com",
    "image": "https://joeyaudi.com/Media/Profile.jpg",
    "sameAs": [
      "https://www.instagram.com/joeyaudi2/",
      "https://www.linkedin.com/in/joey-audi"
    ]
  };

  return (
    <div className={styles.page}>
      <SEO
        title="Joey Audi — Audiovisual marketing and events"
        description="Audiovisual marketing, brand development, and live events. Based in Tampere. Fluent in English, Arabic, and French."
        type="profile"
        structuredData={structuredData}
      />
      <Suspense fallback={<div />}>
        <ParticleBackground density={60} color="#667eea" opacity={0.4} speed={0.5} links={true} />
      </Suspense>
      <div className="container">
        <motion.div
          className={styles.hero}
          variants={staggerContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div
            className={styles.heroImage}
            style={{ y }}
            variants={staggerItem}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.imageGlow}></div>
            <motion.img
              src="/Media/Profile.jpg"
              alt="Portrait of Joey Audi"
              className={styles.profileImage}
              width="300"
              height="300"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.3s ease-out'
              }}
            />
          </motion.div>
          <motion.div className={styles.heroContent} variants={staggerItem}>
            <GradientText as="h1" gradient="primary" className={styles.name}>
              Joey Audi
            </GradientText>
            <motion.div variants={staggerItem} className={styles.roleContainer}>
              <TypewriterText
                sequence={['Audiovisual marketing and events']}
                speed={50}
                repeat={0}
                wrapper="h2"
                className={styles.role}
              />
            </motion.div>
            <motion.p variants={staggerItem} className={styles.description}>
              I bring a visual storyteller's perspective to digital marketing, brand development, and live events.
              From campaign materials and multi-platform video to the nights themselves, I work hands-on.
              I have coordinated international events for up to 600 people, secured €9,000 in sponsorships,
              and produced 60+ videos a month across five social channels. Based in Tampere, Finland.
              Fluent in English, Arabic, and French.
            </motion.p>
            <motion.p variants={staggerItem} className={styles.tools}>
              Premiere Pro, After Effects, Photoshop, Illustrator, Blender, DaVinci Resolve, Unreal Engine
            </motion.p>
          </motion.div>
        </motion.div>

        <StatsCounter items={highlightStats} />

        <ClientsGrid title="Clients & Collaborations" />

        <section className={styles.section} aria-labelledby="selected-work-title">
          <h2 id="selected-work-title" className="section-title">Selected work</h2>
          <p className={styles.sectionLead}>
            Professional and academic work across audiovisual production, event branding, and video. These four are the place to start.
          </p>
          <PortfolioBrowser items={featured} />
          <p className={styles.moreLink}>
            <Link to="/work">View the full portfolio</Link>
          </p>
        </section>

        <section className={styles.section} id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">Experience</h2>
          <div className={styles.experienceList}>
            {experience.map(job => (
              <article key={job.id} className={styles.experienceItem}>
                <div className={styles.experienceTop}>
                  <h3>{job.role}</h3>
                  <span>{job.period}</span>
                </div>
                <p className={styles.experiencePlace}>{job.place}</p>
                <p>{job.detail}</p>
              </article>
            ))}
          </div>
          <p className={styles.moreLink}>
            <Link to="/work#background">Experience and education</Link>
          </p>
        </section>

        <section className={styles.section} id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="section-title">Get in touch</h2>
          <p className={styles.sectionLead}>
            I'm currently seeking full-time opportunities in audiovisual marketing, event coordination, and video content. Based in Tampere, Finland (EET). Email is the most direct way to reach me.
          </p>
          <div className={styles.contactRow}>
            <a href="mailto:contact@joeyaudi.com">contact@joeyaudi.com</a>
            <a href="https://www.linkedin.com/in/joeyaudi" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.instagram.com/joeyaudi2/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
