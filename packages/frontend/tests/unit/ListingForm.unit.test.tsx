import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ListingForm } from '../../src/components/listing/ListingForm';
import { Model } from '../../src/types';

const models: Model[] = [
  { id: 'm1', name: 'Voron Bracket', sku: 'VOC-001', createdAt: '', updatedAt: '' },
];

const noop = () => {};

describe('ListingForm', () => {
  it('renders all required fields', () => {
    render(<ListingForm models={models} onSave={noop} onPreview={noop} />);
    expect(screen.getByLabelText(/model/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/title/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/price/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/category/i)).toBeInTheDocument();
  });

  it('shows validation errors when submitted empty', async () => {
    render(<ListingForm models={models} onSave={noop} onPreview={noop} />);
    fireEvent.click(screen.getByRole('button', { name: /save draft/i }));
    expect(await screen.findAllByRole('alert')).toHaveLength(4);
  });

  it('calls onSave with form data when valid', async () => {
    const onSave = jest.fn();
    render(<ListingForm models={models} onSave={onSave} onPreview={noop} />);

    await userEvent.selectOptions(screen.getByLabelText(/model/i), 'm1');
    await userEvent.type(screen.getByLabelText(/title/i), 'Voron Bracket');
    await userEvent.type(screen.getByLabelText(/description/i), 'A sturdy bracket');
    await userEvent.clear(screen.getByLabelText(/price/i));
    await userEvent.type(screen.getByLabelText(/price/i), '4.99');
    await userEvent.type(screen.getByLabelText(/category/i), 'Parts');

    fireEvent.click(screen.getByRole('button', { name: /save draft/i }));

    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Voron Bracket', price: 4.99 })
    );
  });

  it('calls onPreview when Preview button clicked', () => {
    const onPreview = jest.fn();
    render(<ListingForm models={models} onSave={noop} onPreview={onPreview} />);
    fireEvent.click(screen.getByRole('button', { name: /preview/i }));
    expect(onPreview).toHaveBeenCalled();
  });

  it('allows adding and removing tags', async () => {
    render(<ListingForm models={models} onSave={noop} onPreview={noop} />);
    await userEvent.type(screen.getByLabelText(/tags/i), 'voron');
    fireEvent.click(screen.getByRole('button', { name: /add tag/i }));
    expect(screen.getByText('voron')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /remove tag voron/i }));
    expect(screen.queryByText('voron')).not.toBeInTheDocument();
  });
});
