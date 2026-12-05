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
    role: 'Vice-chairman and event coordinator',
    place: 'CLINT, Tampere',
    period: '2023–2025',
    detail: '30+ events a year. The big nights were about 600 people. Sponsorships for the year came to €9,000.'
  },
  {
    id: 'paidia',
    role: 'Audiovisual technician',
    place: 'Paidia, Nokia Arena',
    period: '2022–2023',
    detail: 'The gaming floor. 40 PCs, VR, consoles, and the graphics and video we posted. About 100 visitors a week.'
  },
  {
    id: 'onepress',
    role: 'Content editor',
    place: 'Onepress TV, remote',
    period: '2024',
    detail: '60+ videos a month for YouTube, Instagram, TikTok, Facebook, and LinkedIn.'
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
        description="Audiovisual marketing and events. Videos, branding, and live events. Based in Tampere. English, Arabic, and French."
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
              I do the videos, the branding, and the events those things are for.
              At Onepress I cut 60+ videos a month across five channels. At CLINT I ran 30+ events a year,
              including nights for about 600 people, and brought in €9,000 in sponsorships.
              Before that I did the AV at Paidia, the gaming floor in Nokia Arena.
              I'm in Tampere. I speak English, Arabic, and French.
            </motion.p>
            <motion.p variants={staggerItem} className={styles.tools}>
              Premiere Pro, After Effects, Photoshop, Illustrator, Blender, DaVinci Resolve, Unreal Engine
            </motion.p>
          </motion.div>
        </motion.div>

        <StatsCounter items={highlightStats} />

        <ClientsGrid title="Places I've worked with" />

        <section className={styles.section} aria-labelledby="selected-work-title">
          <h2 id="selected-work-title" className="section-title">Selected work</h2>
          <p className={styles.sectionLead}>
            These four are the ones I'd send over first.
          </p>
          <PortfolioBrowser items={featured} />
          <p className={styles.moreLink}>
            <Link to="/work">The rest of the work</Link>
          </p>
        </section>

        <section className={styles.section} id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">Where I've done it</h2>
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
            <Link to="/work#background">School, and the earlier jobs</Link>
          </p>
        </section>

        <section className={styles.section} id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title" className="section-title">Get in touch</h2>
          <p className={styles.sectionLead}>
            I'm looking for full-time work. Tampere is home. Remote is fine. Email is the fastest way.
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
