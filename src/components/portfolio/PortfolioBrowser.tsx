import React, { useState } from 'react';
import PortfolioItem from './PortfolioItem';
import Lightbox from './Lightbox';
import CaseStudyModal, { CaseStudyData } from './CaseStudyModal';
import { PortfolioItem as PortfolioItemType } from '../../data/portfolioData';
import styles from '../../pages/Portfolio.module.css';

const getGroupImages = (items: PortfolioItemType[], group: string | null) => {
  if (!group) return [];
  return items
    .filter(item => item.lightboxGroup === group)
    .flatMap(item => {
      if (item.carouselImages) return item.carouselImages;
      if (item.imageSrc) return [{ src: item.imageSrc, alt: item.title }];
      if (item.secondaryImages) return item.secondaryImages;
      return [];
    });
};

interface PortfolioBrowserProps {
  items: PortfolioItemType[];
}

const PortfolioBrowser: React.FC<PortfolioBrowserProps> = ({ items }) => {
  const [lightboxState, setLightboxState] = useState<{
    isOpen: boolean;
    imageSrc: string | null;
    imageAlt: string;
    lightboxGroup: string | null;
    currentIndex: number;
  }>({
    isOpen: false,
    imageSrc: null,
    imageAlt: '',
    lightboxGroup: null,
    currentIndex: 0
  });

  const [caseStudyState, setCaseStudyState] = useState<{
    isOpen: boolean;
    caseStudy: CaseStudyData | null;
  }>({
    isOpen: false,
    caseStudy: null
  });

  const openCaseStudy = (itemId: string) => {
    const item = items.find(i => i.id === itemId);
    if (item && item.caseStudy) {
      setCaseStudyState({
        isOpen: true,
        caseStudy: {
          id: item.id,
          title: item.title,
          subtitle: item.caseStudy.subtitle,
          role: item.caseStudy.role,
          challenge: item.caseStudy.challenge,
          solution: item.caseStudy.solution,
          impact: item.caseStudy.impact,
          tools: item.caseStudy.tools,
          images: item.caseStudy.images,
          thesisLink: item.caseStudy.thesisLink
        }
      });
    }
  };

  const openLightbox = (imageSrc: string, imageAlt: string, lightboxGroup?: string) => {
    const groupImages = lightboxGroup
      ? getGroupImages(items, lightboxGroup)
      : [{ src: imageSrc, alt: imageAlt }];

    const currentIndex = groupImages.findIndex(img => img.src === imageSrc);

    setLightboxState({
      isOpen: true,
      imageSrc,
      imageAlt,
      lightboxGroup: lightboxGroup || null,
      currentIndex: currentIndex >= 0 ? currentIndex : 0
    });
  };

  const navigateLightbox = (direction: number) => {
    if (!lightboxState.lightboxGroup) return;

    const groupImages = getGroupImages(items, lightboxState.lightboxGroup);
    let newIndex = lightboxState.currentIndex + direction;
    if (newIndex < 0) newIndex = groupImages.length - 1;
    if (newIndex >= groupImages.length) newIndex = 0;

    setLightboxState({
      ...lightboxState,
      imageSrc: groupImages[newIndex].src,
      imageAlt: groupImages[newIndex].alt,
      currentIndex: newIndex
    });
  };

  const groupImages = getGroupImages(items, lightboxState.lightboxGroup);

  return (
    <>
      <div className={styles.portfolioGrid}>
        {items.map((item, index) => (
          <div
            key={item.id}
            style={{
              animation: `fadeInUp 0.6s ease ${index * 0.05}s both`,
              animationIterationCount: 1,
              maxWidth: '100%',
              overflow: 'hidden'
            }}
          >
            <PortfolioItem
              item={item}
              onImageClick={openLightbox}
              onCaseStudyClick={openCaseStudy}
            />
          </div>
        ))}
      </div>

      <Lightbox
        isOpen={lightboxState.isOpen}
        imageSrc={lightboxState.imageSrc}
        imageAlt={lightboxState.imageAlt}
        onClose={() => setLightboxState(prev => ({ ...prev, isOpen: false }))}
        onNext={() => navigateLightbox(1)}
        onPrev={() => navigateLightbox(-1)}
        currentIndex={lightboxState.currentIndex}
        totalImages={groupImages.length}
      />

      <CaseStudyModal
        isOpen={caseStudyState.isOpen}
        caseStudy={caseStudyState.caseStudy}
        onClose={() => setCaseStudyState({ isOpen: false, caseStudy: null })}
      />
    </>
  );
};

export default PortfolioBrowser;
