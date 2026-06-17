import React from 'react';
import { PrintJob, PrintJobStatus } from '../../types';

interface Props {
  jobs: PrintJob[];
  onUpdateStatus: (id: string, status: PrintJobStatus, failureNote?: string) => void;
  onConfirm: (id: string) => void;
  onDelete: (id: string) => void;
  onGenerateSuggested: () => void;
}

const STATUS_ORDER: PrintJobStatus[] = ['Suggested', 'Queued', 'Printing', 'Complete', 'Failed'];

const STATUS_COLOURS: Record<PrintJobStatus, string> = {
  Suggested: '#f0ad4e',
  Queued: '#5bc0de',
  Printing: '#337ab7',
  Complete: '#5cb85c',
  Failed: '#d9534f',
};

const NEXT_STATUS: Partial<Record<PrintJobStatus, PrintJobStatus>> = {
  Queued: 'Printing',
  Printing: 'Complete',
};

export function PrintJobQueue({ jobs, onUpdateStatus, onConfirm, onDelete, onGenerateSuggested }: Props) {
  const grouped = STATUS_ORDER.reduce<Record<PrintJobStatus, PrintJob[]>>(
    (acc, s) => ({ ...acc, [s]: jobs.filter((j) => j.status === s) }),
    {} as Record<PrintJobStatus, PrintJob[]>
  );

  return (
    <section aria-label="Print job queue">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Print Job Queue</h2>
        <button onClick={onGenerateSuggested}>Generate Suggested Jobs</button>
      </div>

      {STATUS_ORDER.map((status) => (
        grouped[status].length > 0 && (
          <div key={status} style={{ marginBottom: 24 }}>
            <h3 style={{ color: STATUS_COLOURS[status] }}>{status}</h3>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>Model</th>
                  <th>SKU</th>
                  <th>Qty</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {grouped[status].map((job) => (
                  <tr key={job.id}>
                    <td>{job.model?.name ?? '—'}</td>
                    <td>{job.model?.sku ?? '—'}</td>
                    <td>{job.quantity}</td>
                    <td>{new Date(job.createdAt).toLocaleDateString('en-GB')}</td>
                    <td style={{ display: 'flex', gap: 4 }}>
                      {status === 'Suggested' && (
                        <button onClick={() => onConfirm(job.id)}>Confirm</button>
                      )}
                      {NEXT_STATUS[status] && (
                        <button onClick={() => onUpdateStatus(job.id, NEXT_STATUS[status]!)}>
                          Mark {NEXT_STATUS[status]}
                        </button>
                      )}
                      {status === 'Printing' && (
                        <button onClick={() => {
                          const note = window.prompt('Failure reason (optional):') ?? '';
                          onUpdateStatus(job.id, 'Failed', note);
                        }}>
                          Mark Failed
                        </button>
                      )}
                      {(status === 'Suggested' || status === 'Queued') && (
                        <button onClick={() => onDelete(job.id)}>Delete</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ))}

      {jobs.length === 0 && <p>No print jobs. Click "Generate Suggested Jobs" to create jobs for models below target stock.</p>}
    </section>
  );
}
