import React, { useEffect, useState } from 'react';
import { printJobsApi, stockApi } from '../services/api';
import { PrintJob, PrintJobStatus, StockLevel } from '../types';
import { PrintJobQueue } from '../components/print-queue/PrintJobQueue';
import { StockDashboard } from '../components/stock/StockDashboard';

export function PrintQueuePage() {
  const [jobs, setJobs] = useState<PrintJob[]>([]);
  const [stock, setStock] = useState<StockLevel[]>([]);
  const [error, setError] = useState<string | null>(null);

  const refresh = () =>
    Promise.all([printJobsApi.getAll(), stockApi.getAll()])
      .then(([j, s]) => { setJobs(j.data); setStock(s.data); })
      .catch((e) => setError(e.message));

  useEffect(() => { refresh(); }, []);

  const handleUpdateStatus = async (id: string, status: PrintJobStatus, failureNote?: string) => {
    try {
      await printJobsApi.updateStatus(id, status, failureNote);
      await refresh();
    } catch (e: unknown) {
      setError((e as Error).message);
    }
  };

  const handleConfirm = async (id: string) => {
    try {
      await printJobsApi.confirm(id);
      await refresh();
    } catch (e: unknown) {
      setError((e as Error).message);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/print-jobs/${id}`, { method: 'DELETE' });
      await refresh();
    } catch (e: unknown) {
      setError((e as Error).message);
    }
  };

  const handleGenerateSuggested = async () => {
    try {
      await printJobsApi.generateSuggested();
      await refresh();
    } catch (e: unknown) {
      setError((e as Error).message);
    }
  };

  return (
    <div>
      {error && <p role="alert" style={{ color: 'red' }}>{error}</p>}
      <StockDashboard levels={stock} onSetTarget={() => {}} />
      <hr />
      <PrintJobQueue
        jobs={jobs}
        onUpdateStatus={handleUpdateStatus}
        onConfirm={handleConfirm}
        onDelete={handleDelete}
        onGenerateSuggested={handleGenerateSuggested}
      />
    </div>
  );
}
