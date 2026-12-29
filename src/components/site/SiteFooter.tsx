import { useState } from 'react';
import { CaldexoBrandMark, Modal } from '../ui/SharedUI';
import { navigate, scrollToSection } from '../../lib/router';
import {
  CookiesPolicyContent,
  PrivacyPolicyContent,
  TermsConditionsContent,
} from './LegalDocuments';

type SiteFooterProps = {
  variant?: 'landing' | 'product';
};

type LegalDocKey = 'privacy' | 'terms' | 'cookies';

const FOOTER_NAV_LINKS = [
  { id: 'platform', label: 'Platform Overview' },
  { id: 'features', label: 'Features' },
  { id: 'use-cases', label: 'Use Cases' },
  { id: 'pricing', label: 'Pricing' },
] as const;

const FOOTER_COMPANY_LINKS = [
  { id: 'about', label: 'Vision & Mission' },
  { id: 'platform', label: 'Control Plane' },
  { id: 'pricing', label: 'Monthly Plans' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact Engineering' },
] as const;

export function SiteFooter({ variant: _variant = 'landing' }: SiteFooterProps) {
  const [legalModal, setLegalModal] = useState<LegalDocKey | null>(null);

  return (
    <>
      <footer className="border-t border-[#1B3B5A] bg-[#102A43] text-[#CBD5E1]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <CaldexoBrandMark light size="lg" />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#94A3B8]">
              Web-based data streaming management and anomaly review platform for industrial IoT and
              engineering operations.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">Navigation</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <a
                  href="/"
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection('home');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/product"
                  onClick={(event) => {
                    event.preventDefault();
                    navigate('/product');
                  }}
                  className="transition-colors hover:text-white"
                >
                  Product
                </a>
              </li>
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href="/"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">Company</p>
            <ul className="mt-3 space-y-2 text-xs">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href="/"
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white">Legal</p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Terms and Conditions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('cookies')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  Cookies Policy
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-4 text-xs text-[#94A3B8] sm:px-6 lg:px-8">
            <span>
              © 2026 Caldexo Technologies (Private) Limited &amp; Caldexo Technologies, Inc. All
              rights reserved.
            </span>
            <span>Industrial Data Management &amp; Anomaly Monitoring</span>
          </div>
        </div>
      </footer>

      <Modal
        open={legalModal !== null}
        onClose={() => setLegalModal(null)}
        maxWidth="max-w-3xl"
        title={
          legalModal === 'privacy'
            ? 'Privacy Policy'
            : legalModal === 'cookies'
              ? 'Cookies Policy'
              : 'Terms and Conditions'
        }
        subtitle="Caldexo Technologies, Inc. · Last updated: December 28, 2026"
      >
        <div className="mb-5 flex flex-wrap gap-2 border-b border-[#DDE5EE] pb-4">
          {(
            [
              { id: 'privacy', label: 'Privacy Policy' },
              { id: 'terms', label: 'Terms and Conditions' },
              { id: 'cookies', label: 'Cookies Policy' },
            ] as const
          ).map((doc) => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setLegalModal(doc.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                legalModal === doc.id
                  ? 'bg-[#102A43] text-white'
                  : 'bg-[#F4F7FA] text-[#526075] border border-[#DDE5EE] hover:text-[#102A43]'
              }`}
            >
              {doc.label}
            </button>
          ))}
        </div>

        {legalModal === 'privacy' && <PrivacyPolicyContent />}
        {legalModal === 'terms' && (
          <TermsConditionsContent onOpenPrivacy={() => setLegalModal('privacy')} />
        )}
        {legalModal === 'cookies' && (
          <CookiesPolicyContent onOpenPrivacy={() => setLegalModal('privacy')} />
        )}
      </Modal>
    </>
  );
}
