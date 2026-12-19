"use client";
import React, { createContext } from 'react';

export const PortfolioContext = createContext();

const categoryTitles = [
  'Website & Landing Page'
];

const initialCategoryProjects = {
  'Website & Landing Page': [
    { id: 'web-0', title: 'Pradika Studio', category: 'Website Development', description: 'Galeri karya arsitektur, desain interior & konstruksi', keterangan: 'Company Profile', image: '/pradika.png', url: 'https://projectpradika.com/' },
    { id: 'lp-0', title: 'Kala', category: 'Landing Page', description: 'Blok waktu harian untuk freelancer, desainer & developer', keterangan: 'Landing Page', image: '/kala.png', url: 'https://kala-landing-page-zakielthabrany-bits-projects.vercel.app/' },
    { id: 'web-1', title: 'Sela Roastery', category: 'Website Development', description: 'Company profile & landing page coffee roastery', keterangan: 'Company Profile', image: '/sela.png', url: 'https://sela-roastery-zakielthabrany-bits-projects.vercel.app/' },
    { id: 'web-2', title: 'E-Commerce Website', category: 'Website Development', image: null },
    { id: 'web-3', title: 'Portfolio Website', category: 'Website Development', image: null },
    { id: 'web-4', title: 'Booking Website', category: 'Website Development', image: null },
    { id: 'lp-1', title: 'Product Launch Landing Page', category: 'Landing Page', image: null },
    { id: 'lp-2', title: 'Event Registration Landing Page', category: 'Landing Page', image: null },
    { id: 'lp-3', title: 'Service Promo Landing Page', category: 'Landing Page', image: null },
    { id: 'lp-4', title: 'Waitlist Landing Page', category: 'Landing Page', image: null },
  ],
};

const initialContact = {
  email: 'zaki.elthabrany@gmail.com',
  whatsapp: '6285655655778',
  ig: 'https://instagram.com/',
  tw: 'https://twitter.com/',
  li: 'https://linkedin.com/'
};

export const PortfolioProvider = ({ children }) => {
  const categories = categoryTitles.map(title => ({
    title,
    projects: initialCategoryProjects[title] || []
  }));

  return (
    <PortfolioContext.Provider value={{ categories, contactInfo: initialContact }}>
      {children}
    </PortfolioContext.Provider>
  );
};
