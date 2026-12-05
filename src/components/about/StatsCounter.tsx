import React, { useEffect, useState, useRef } from 'react';
import { Stat, stats } from '../../data/aboutData';
import styles from './StatsCounter.module.css';

interface StatsCounterProps {
  items?: Stat[];
}

const StatsCounter: React.FC<StatsCounterProps> = ({ items = stats }) => {
  const [counts, setCounts] = useState(items.map(() => 0));
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return;

    let started = false;
    const timers: Array<ReturnType<typeof setInterval>> = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting || started) return;
          started = true;
          items.forEach((stat, index) => {
            const duration = 2000;
            const steps = 60;
            const increment = stat.count / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.count) {
                current = stat.count;
                clearInterval(timer);
              }
              setCounts(prev => {
                const next = [...prev];
                next[index] = Math.floor(current);
                return next;
              });
            }, duration / steps);
            timers.push(timer);
          });
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      timers.forEach(clearInterval);
    };
  }, [items]);

  return (
    <div ref={statsRef} className={`${styles.stats} fade-in`}>
      {items.map((stat, index) => (
        <div key={stat.label} className={styles.statItem}>
          <span className={styles.statNumber}>{counts[index].toLocaleString('en-US')}</span>
          <span className={styles.statLabel}>{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default StatsCounter;
