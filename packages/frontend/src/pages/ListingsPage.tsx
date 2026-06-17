import React, { useEffect, useState } from 'react';
import { listingsApi, modelsApi } from '../services/api';
import { Listing, Model, Platform } from '../types';
import { ListingForm } from '../components/listing/ListingForm';
import { ListingPreview } from '../components/listing/ListingPreview';

type View = 'list' | 'form' | 'preview';

export function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [models, setModels] = useState<Model[]>([]);
  const [view, setView] = useState<View>('list');
  const [selected, setSelected] = useState<Partial<Listing> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([listingsApi.getAll(), modelsApi.getAll()])
      .then(([l, m]) => {
        setListings(l.data);
        setModels(m.data);
      })
      .catch((e) => setError(e.message));
  }, []);

  const handleSave = async (data: Partial<Listing>) => {
    try {
      if (data.id) {
        const res = await listingsApi.update(data.id, data);
        setListings((prev) => prev.map((l) => (l.id === data.id ? res.data : l)));
      } else {
        const res = await listingsApi.create(data);
        setListings((prev) => [res.data, ...prev]);
        setSelected(res.data);
      }
      setView('list');
    } catch (e: unknown) {
      setError((e as Error).message);
    }
  };

  const handlePublish = async (platform: Exclude<Platform, 'Both'>) => {
    if (!selected?.id) return;
    try {
      const res = await listingsApi.publish(selected.id, '');
      setListings((prev) => prev.map((l) => (l.id === selected.id ? res.data : l)));
      setSelected(res.data);
    } catch (e: unknown) {
      setError((e as Error).message);
    }
  };

  if (view === 'form') {
    return (
      <ListingForm
        models={models}
        initial={selected ?? undefined}
        onSave={handleSave}
        onPreview={(data) => { setSelected(data); setView('preview'); }}
      />
    );
  }

  if (view === 'preview' && selected) {
    return (
      <ListingPreview
        listing={selected}
        onEdit={() => setView('form')}
        onPublish={handlePublish}
      />
    );
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h1>Listings</h1>
        <button onClick={() => { setSelected(null); setView('form'); }}>+ New Listing</button>
      </div>
      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Title</th><th>Platform</th><th>Price</th><th>Status</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((l) => (
            <tr key={l.id}>
              <td>{l.title}</td>
              <td>{l.platform}</td>
              <td>{l.currency} {l.price.toFixed(2)}</td>
              <td>{l.status}</td>
              <td style={{ display: 'flex', gap: 4 }}>
                <button onClick={() => { setSelected(l); setView('form'); }}>Edit</button>
                <button onClick={() => { setSelected(l); setView('preview'); }}>Preview</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
