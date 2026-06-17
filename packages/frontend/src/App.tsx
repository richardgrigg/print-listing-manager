import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { ListingsPage } from './pages/ListingsPage';
import { PrintQueuePage } from './pages/PrintQueuePage';

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '12px 24px', borderBottom: '1px solid #ddd', display: 'flex', gap: 24 }}>
        <strong>Print Listing Manager</strong>
        <NavLink to="/">Listings</NavLink>
        <NavLink to="/queue">Print Queue</NavLink>
      </nav>
      <main style={{ padding: 24 }}>
        <Routes>
          <Route path="/" element={<ListingsPage />} />
          <Route path="/queue" element={<PrintQueuePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
