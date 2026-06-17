import { ApiResponse, Listing, Model, PrintJob, StockLevel } from '../types';

const BASE = import.meta.env.VITE_API_BASE_URL ?? '';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...init?.headers },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `HTTP ${res.status}`);
  }
  return res.json();
}

export const listingsApi = {
  getAll: () => request<ApiResponse<Listing[]>>('/api/listings'),
  getById: (id: string) => request<ApiResponse<Listing>>(`/api/listings/${id}`),
  create: (body: Partial<Listing>) =>
    request<ApiResponse<Listing>>('/api/listings', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: string, body: Partial<Listing>) =>
    request<ApiResponse<Listing>>(`/api/listings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    }),
  publish: (id: string, externalUrl: string) =>
    request<ApiResponse<Listing>>(`/api/listings/${id}/publish`, {
      method: 'POST',
      body: JSON.stringify({ externalUrl }),
    }),
  archive: (id: string) =>
    request<ApiResponse<Listing>>(`/api/listings/${id}/archive`, { method: 'POST' }),
  delete: (id: string) =>
    request<void>(`/api/listings/${id}`, { method: 'DELETE' }),
};

export const modelsApi = {
  getAll: () => request<ApiResponse<Model[]>>('/api/models'),
  create: (body: Partial<Model>) =>
    request<ApiResponse<Model>>('/api/models', { method: 'POST', body: JSON.stringify(body) }),
};

export const printJobsApi = {
  getAll: () => request<ApiResponse<PrintJob[]>>('/api/print-jobs'),
  create: (body: Partial<PrintJob>) =>
    request<ApiResponse<PrintJob>>('/api/print-jobs', { method: 'POST', body: JSON.stringify(body) }),
  updateStatus: (id: string, status: string, failureNote?: string) =>
    request<ApiResponse<PrintJob>>(`/api/print-jobs/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, failureNote }),
    }),
  generateSuggested: () =>
    request<ApiResponse<PrintJob[]>>('/api/print-jobs/generate-suggested', { method: 'POST' }),
  confirm: (id: string) =>
    request<ApiResponse<PrintJob>>(`/api/print-jobs/${id}/confirm`, { method: 'POST' }),
};

export const stockApi = {
  getAll: () => request<ApiResponse<StockLevel[]>>('/api/stock'),
  getBelowTarget: () => request<ApiResponse<StockLevel[]>>('/api/stock/below-target'),
};
