import React from 'react';
import { StockLevel } from '../../types';

interface Props {
  levels: StockLevel[];
  onSetTarget: (modelId: string, target: number) => void;
}

function stockColour(onHand: number, target: number): string {
  if (onHand < 2) return '#d9534f';
  if (onHand < target) return '#f0ad4e';
  return '#5cb85c';
}

export function StockDashboard({ levels, onSetTarget }: Props) {
  return (
    <section aria-label="Stock dashboard">
      <h2>Stock Levels</h2>
      {levels.length === 0 && <p>No models found. Add a model to start tracking stock.</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr>
            <th>Model</th>
            <th>SKU</th>
            <th>On Hand</th>
            <th>Target</th>
            <th>Status</th>
            <th>Set Target</th>
          </tr>
        </thead>
        <tbody>
          {levels.map((s) => {
            const colour = stockColour(s.onHand, s.target);
            return (
              <tr key={s.id}>
                <td>{s.model?.name ?? '—'}</td>
                <td>{s.model?.sku ?? '—'}</td>
                <td style={{ color: colour, fontWeight: 'bold' }}>{s.onHand}</td>
                <td>{s.target}</td>
                <td>
                  <span
                    aria-label={`Stock status: ${s.onHand < 2 ? 'critical' : s.onHand < s.target ? 'low' : 'ok'}`}
                    style={{
                      display: 'inline-block',
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      background: colour,
                    }}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    defaultValue={s.target}
                    min={1}
                    style={{ width: 60 }}
                    onBlur={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!isNaN(val) && val !== s.target) onSetTarget(s.modelId, val);
                    }}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </section>
  );
}
