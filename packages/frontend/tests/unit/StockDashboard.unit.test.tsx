import React from 'react';
import { render, screen } from '@testing-library/react';
import { StockDashboard } from '../../src/components/stock/StockDashboard';
import { StockLevel } from '../../src/types';

const levels: StockLevel[] = [
  { id: 's1', modelId: 'm1', onHand: 0, target: 5, model: { id: 'm1', name: 'Bracket', sku: 'BR-001', createdAt: '', updatedAt: '' } },
  { id: 's2', modelId: 'm2', onHand: 3, target: 5, model: { id: 'm2', name: 'Clip', sku: 'CL-001', createdAt: '', updatedAt: '' } },
  { id: 's3', modelId: 'm3', onHand: 5, target: 5, model: { id: 'm3', name: 'Mount', sku: 'MT-001', createdAt: '', updatedAt: '' } },
];

describe('StockDashboard', () => {
  it('renders all models', () => {
    render(<StockDashboard levels={levels} onSetTarget={jest.fn()} />);
    expect(screen.getByText('Bracket')).toBeInTheDocument();
    expect(screen.getByText('Clip')).toBeInTheDocument();
    expect(screen.getByText('Mount')).toBeInTheDocument();
  });

  it('shows critical status label for stock with onHand < 2', () => {
    render(<StockDashboard levels={levels} onSetTarget={jest.fn()} />);
    expect(screen.getByLabelText('Stock status: critical')).toBeInTheDocument();
  });

  it('shows low status label for stock below target but >= 2', () => {
    render(<StockDashboard levels={levels} onSetTarget={jest.fn()} />);
    expect(screen.getByLabelText('Stock status: low')).toBeInTheDocument();
  });

  it('shows ok status label for stock at target', () => {
    render(<StockDashboard levels={levels} onSetTarget={jest.fn()} />);
    expect(screen.getByLabelText('Stock status: ok')).toBeInTheDocument();
  });

  it('shows empty state when no levels', () => {
    render(<StockDashboard levels={[]} onSetTarget={jest.fn()} />);
    expect(screen.getByText(/no models found/i)).toBeInTheDocument();
  });
});
