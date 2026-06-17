import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { ListingPreview } from '../../src/components/listing/ListingPreview';
import { Listing } from '../../src/types';

const draft: Partial<Listing> = {
  title: 'Voron Bracket',
  description: 'A sturdy bracket for Voron printers',
  price: 4.99,
  currency: 'GBP',
  category: 'Parts',
  tags: ['voron', '3d printing'],
  status: 'Draft',
  platform: 'Both',
  photos: [],
};

describe('ListingPreview', () => {
  it('renders the listing title and price', () => {
    render(<ListingPreview listing={draft} onPublish={jest.fn()} onEdit={jest.fn()} />);
    expect(screen.getByText('Voron Bracket')).toBeInTheDocument();
    expect(screen.getByText(/4\.99/)).toBeInTheDocument();
  });

  it('defaults to Etsy layout', () => {
    render(<ListingPreview listing={draft} onPublish={jest.fn()} onEdit={jest.fn()} />);
    expect(screen.getByRole('article', { name: /etsy preview/i })).toBeInTheDocument();
  });

  it('switches to eBay layout when eBay button pressed', () => {
    render(<ListingPreview listing={draft} onPublish={jest.fn()} onEdit={jest.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /ebay/i }));
    expect(screen.getByRole('article', { name: /ebay preview/i })).toBeInTheDocument();
  });

  it('shows publish buttons for Draft listings with platform Both', () => {
    render(<ListingPreview listing={draft} onPublish={jest.fn()} onEdit={jest.fn()} />);
    expect(screen.getByRole('button', { name: /publish to etsy/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /publish to ebay/i })).toBeInTheDocument();
  });

  it('hides publish buttons for Published listings', () => {
    render(
      <ListingPreview
        listing={{ ...draft, status: 'Published' }}
        onPublish={jest.fn()}
        onEdit={jest.fn()}
      />
    );
    expect(screen.queryByRole('button', { name: /publish to/i })).not.toBeInTheDocument();
  });

  it('calls onEdit when Edit button clicked', () => {
    const onEdit = jest.fn();
    render(<ListingPreview listing={draft} onPublish={jest.fn()} onEdit={onEdit} />);
    fireEvent.click(screen.getByRole('button', { name: /edit/i }));
    expect(onEdit).toHaveBeenCalled();
  });
});
