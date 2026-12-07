'use client';

import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaLock, FaDownload } from 'react-icons/fa';
import LocalizedLink from '../LocalizedLink/LocalizedLink';
import './footer.scss';

const Footer: React.FC = () => {
  const { t } = useTranslation();
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') setInstallPrompt(null);
  };

  const paymentMethods = (t('footer.payments.methods', { returnObjects: true }) as string[]) || [];

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-column brand-col">
          <h4 className="footer-header">{t('footer.company.name')}</h4>
          <ul className="footer-links compact-nav">
            <li><LocalizedLink href="/" className="footer-nav-link">{t('footer.explore.home')}</LocalizedLink></li>
            <li><LocalizedLink href="/about" className="footer-nav-link">{t('footer.explore.about')}</LocalizedLink></li>
            <li>
              <a href="https://profineart.ch" className="footer-nav-link" target="_blank" rel="noopener noreferrer">
                {t('footer.explore.studio')}
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-header">{t('categories.subtitle')}</h4>
          <ul className="footer-links">
            <li><LocalizedLink href="/categories/oil-paintings" className="footer-nav-link">{t('categories.oil_paintings')}</LocalizedLink></li>
            <li><LocalizedLink href="/categories/drawings" className="footer-nav-link">{t('categories.drawings')}</LocalizedLink></li>
            <li><LocalizedLink href="/categories/watercolors" className="footer-nav-link">{t('categories.watercolors')}</LocalizedLink></li>
            <li><LocalizedLink href="/categories/tempera" className="footer-nav-link">{t('categories.tempera')}</LocalizedLink></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-header">{t('styleCategories.subtitle')}</h4>
          <ul className="footer-links grid-links">
            <li><LocalizedLink href="/stylecategories/portrait" className="footer-nav-link">{t('styleCategories.portrait')}</LocalizedLink></li>
            <li><LocalizedLink href="/stylecategories/nude" className="footer-nav-link">{t('styleCategories.nude')}</LocalizedLink></li>
            <li><LocalizedLink href="/stylecategories/landscape-still-life" className="footer-nav-link">{t('styleCategories.landscapeStillLife')}</LocalizedLink></li>
            <li><LocalizedLink href="/stylecategories/memento-mori" className="footer-nav-link">{t('styleCategories.mementoMori')}</LocalizedLink></li>
            <li><LocalizedLink href="/stylecategories/psychological-realism" className="footer-nav-link">{t('styleCategories.psychologicalRealism')}</LocalizedLink></li>
            <li><LocalizedLink href="/stylecategories/heritage-antiques" className="footer-nav-link">{t('styleCategories.heritageAntiques')}</LocalizedLink></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4 className="footer-header">{t('footer.connect.title')}</h4>
          <div className="footer-contact-item">
            <FaEnvelope className="footer-icon" />
            <a href={`mailto:${t('footer.connect.email')}`} className="footer-nav-link">
              {t('footer.connect.email')}
            </a>
          </div>

          <div className="footer-payment-wrapper">
            <h4 className="footer-header sub-header">{t('footer.payments.title')}</h4>
            <div className="footer-stripe-info">
              <FaLock className="footer-icon-lock" />
              <span>{t('footer.payments.processedBy')} <strong>Stripe</strong></span>
            </div>
            <div className="footer-payment-icons">
              {Array.isArray(paymentMethods) && paymentMethods.map((method, index) => (
                <span key={index} className="payment-badge">{method}</span>
              ))}
            </div>
          </div>

          {installPrompt && (
            <button className="footer-install-btn" onClick={handleInstallClick}>
              <FaDownload className="footer-icon-btn" /> {t('footer.actions.install')}
            </button>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="footer-copyright">{t('footer.bottom.copyright')} {t('footer.bottom.rights')}</p>
          <div className="footer-legal-links">
            <LocalizedLink href="/legal" className="footer-bottom-link">{t('footer.bottom.legal')}</LocalizedLink>
            <span className="footer-separator">|</span>
            <LocalizedLink href="/terms" className="footer-bottom-link">{t('footer.bottom.terms')}</LocalizedLink>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;