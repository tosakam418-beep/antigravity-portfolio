"use client";

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

const HashRouterComponent = dynamic(
  () => import('react-router-dom').then((mod) => mod.HashRouter),
  { ssr: false }
);

import { Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/screens/Home';
import BlogList from '@/screens/BlogList';
import BlogDetail from '@/screens/BlogDetail';
import Contact from '@/screens/Contact';

const App: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Or a loading skeleton
  }

  return (
    <HashRouterComponent>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </HashRouterComponent>
  );
};

export default App;
