export type Platform = 'Etsy' | 'eBay' | 'Both';
export type ListingStatus = 'Draft' | 'Published' | 'Archived';
export type PrintJobStatus = 'Suggested' | 'Queued' | 'Printing' | 'Complete' | 'Failed';

export interface Model {
  id: string;
  name: string;
  sku: string;
  description?: string;
  stock?: StockLevel;
  createdAt: string;
  updatedAt: string;
}

export interface Photo {
  id: string;
  listingId: string;
  filePath: string;
  sortOrder: number;
}

export interface Listing {
  id: string;
  modelId: string;
  model?: Model;
  title: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  tags: string[];
  status: ListingStatus;
  platform: Platform;
  externalUrl?: string;
  photos: Photo[];
  createdAt: string;
  updatedAt: string;
}

export interface PrintJob {
  id: string;
  modelId: string;
  model?: Model;
  quantity: number;
  status: PrintJobStatus;
  failureNote?: string;
  createdAt: string;
  completedAt?: string;
}

export interface StockLevel {
  id: string;
  modelId: string;
  model?: Model;
  onHand: number;
  target: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
