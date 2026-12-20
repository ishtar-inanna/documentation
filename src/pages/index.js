import React, { useState } from 'react';
import Layout from '@theme/Layout';

import Hero from '../components/Hero';
import ManualGrid from '../components/ManualGrid';

import useManuals from '../data/useManuals';

export default function Home() {
  const manuals = useManuals();
  const [searchQuery, setSearchQuery] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredManuals = manuals.filter(
    ({ title, description }) =>
      title.toLowerCase().includes(normalizedQuery) ||
      description.toLowerCase().includes(normalizedQuery)
  );

  return (
    <Layout
      title="Technical Documentation"
      description="Product manuals and technical references"
    >
      <main className="documentation-home">

        <Hero
          searchQuery={searchQuery}
          onSearch={setSearchQuery}
        />

        <ManualGrid
          manuals={filteredManuals}
          total={manuals.length}
          onClear={() => setSearchQuery('')}
        />

      </main>
    </Layout>
  );
}