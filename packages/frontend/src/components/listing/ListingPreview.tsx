import React, { useState } from 'react';
import { Listing, Platform } from '../../types';

interface Props {
  listing: Partial<Listing>;
  onPublish: (platform: Exclude<Platform, 'Both'>) => void;
  onEdit: () => void;
}

type ViewMode = 'Etsy' | 'eBay';
type DeviceMode = 'desktop' | 'mobile';

export function ListingPreview({ listing, onPublish, onEdit }: Props) {
  const [viewMode, setViewMode] = useState<ViewMode>('Etsy');
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('desktop');

  const tags: string[] = Array.isArray(listing.tags)
    ? listing.tags
    : typeof listing.tags === 'string'
    ? JSON.parse(listing.tags as string)
    : [];

  const isPublished = listing.status === 'Published';

  return (
    <div
      aria-label="Listing preview"
      style={{ maxWidth: deviceMode === 'mobile' ? 375 : 960, margin: '0 auto' }}
    >
      <div role="toolbar" aria-label="Preview controls" style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <button onClick={onEdit}>← Edit</button>
        <button
          aria-pressed={viewMode === 'Etsy'}
          onClick={() => setViewMode('Etsy')}
        >
          Etsy
        </button>
        <button
          aria-pressed={viewMode === 'eBay'}
          onClick={() => setViewMode('eBay')}
        >
          eBay
        </button>
        <button
          aria-pressed={deviceMode === 'desktop'}
          onClick={() => setDeviceMode('desktop')}
        >
          Desktop
        </button>
        <button
          aria-pressed={deviceMode === 'mobile'}
          onClick={() => setDeviceMode('mobile')}
        >
          Mobile
        </button>
      </div>

      {viewMode === 'Etsy' ? (
        <EtsyLayout listing={listing} tags={tags} />
      ) : (
        <EbayLayout listing={listing} tags={tags} />
      )}

      {!isPublished && (
        <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
          {(listing.platform === 'Etsy' || listing.platform === 'Both') && (
            <button onClick={() => onPublish('Etsy')}>Publish to Etsy</button>
          )}
          {(listing.platform === 'eBay' || listing.platform === 'Both') && (
            <button onClick={() => onPublish('eBay')}>Publish to eBay</button>
          )}
        </div>
      )}

      {isPublished && listing.externalUrl && (
        <p>
          Live listing:{' '}
          <a href={listing.externalUrl} target="_blank" rel="noreferrer">
            {listing.externalUrl}
          </a>
        </p>
      )}
    </div>
  );
}

function EtsyLayout({ listing, tags }: { listing: Partial<Listing>; tags: string[] }) {
  return (
    <article aria-label="Etsy preview" style={{ border: '1px solid #ddd', padding: 24, borderRadius: 8 }}>
      <div style={{ background: '#f7f4f0', padding: 16, marginBottom: 16, minHeight: 300 }}>
        {listing.photos?.length ? (
          <img src={listing.photos[0].filePath} alt={listing.title} style={{ maxWidth: '100%' }} />
        ) : (
          <div style={{ textAlign: 'center', padding: 64, color: '#999' }}>No photo uploaded</div>
        )}
      </div>
      <h1 style={{ fontSize: 20, fontFamily: 'Georgia, serif' }}>{listing.title || 'Untitled'}</h1>
      <p style={{ fontSize: 22, fontWeight: 'bold' }}>
        {listing.currency} {listing.price?.toFixed(2) ?? '0.00'}
      </p>
      <p style={{ color: '#555', whiteSpace: 'pre-wrap' }}>{listing.description}</p>
      {tags.length > 0 && (
        <ul aria-label="Tags" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, listStyle: 'none', padding: 0 }}>
          {tags.map((t) => (
            <li key={t} style={{ background: '#f0ede8', padding: '4px 8px', borderRadius: 4, fontSize: 13 }}>
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function EbayLayout({ listing, tags }: { listing: Partial<Listing>; tags: string[] }) {
  return (
    <article aria-label="eBay preview" style={{ border: '1px solid #ddd', padding: 24 }}>
      <h1 style={{ fontSize: 18, fontFamily: 'Arial, sans-serif' }}>{listing.title || 'Untitled'}</h1>
      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ flex: '0 0 40%', background: '#f5f5f5', minHeight: 240 }}>
          {listing.photos?.length ? (
            <img src={listing.photos[0].filePath} alt={listing.title} style={{ maxWidth: '100%' }} />
          ) : (
            <div style={{ textAlign: 'center', padding: 64, color: '#999' }}>No photo</div>
          )}
        </div>
        <div>
          <p style={{ fontSize: 24, color: '#c7232c', fontWeight: 'bold' }}>
            {listing.currency} {listing.price?.toFixed(2) ?? '0.00'}
          </p>
          <dl>
            <dt>Condition</dt>
            <dd>New</dd>
            <dt>Category</dt>
            <dd>{listing.category || '—'}</dd>
          </dl>
        </div>
      </div>
      <section style={{ marginTop: 16 }}>
        <h2 style={{ fontSize: 14 }}>Item description</h2>
        <p style={{ whiteSpace: 'pre-wrap', fontSize: 14 }}>{listing.description}</p>
      </section>
      {tags.length > 0 && (
        <ul aria-label="Tags" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, listStyle: 'none', padding: 0 }}>
          {tags.map((t) => (
            <li key={t} style={{ background: '#e5e5e5', padding: '2px 6px', fontSize: 12 }}>
              {t}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
