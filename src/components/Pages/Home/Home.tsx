'use client';

import React, { useRef } from 'react';
import HelloHero from '../HelloHero/HelloHero';
import Categories from '../Categories/Categories';
import StyleCategories from '../StyleCategories/StyleCategories';
import SelectedWorksCard from '../../SelectedWorks/SelectedWorksCard';
import VideoPage from '../../VideoPage/VideoPage';
import './home.scss';

const Home: React.FC = () => {
  const categoriesSectionRef = useRef<HTMLDivElement>(null);

  const handleScrollToNext = () => {
    if (categoriesSectionRef.current) {
      categoriesSectionRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <div className="homepage-wrapper">
      <HelloHero />

      <div ref={categoriesSectionRef}>
        <section id="selected">
          <SelectedWorksCard />
        </section>

        <section id="genre">
          <StyleCategories />
        </section>

        <section id="technique">
          <Categories />
        </section>

        <VideoPage />
      </div>
    </div>
  );
};

export default Home;