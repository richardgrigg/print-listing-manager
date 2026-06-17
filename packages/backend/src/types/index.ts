export type Platform = 'Etsy' | 'eBay' | 'Both';
export type ListingStatus = 'Draft' | 'Published' | 'Archived';
export type PrintJobStatus = 'Suggested' | 'Queued' | 'Printing' | 'Complete' | 'Failed';

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  error: string;
  details?: unknown;
}

export interface CreateModelDto {
  name: string;
  sku: string;
  description?: string;
}

export interface CreateListingDto {
  modelId: string;
  title: string;
  description: string;
  price: number;
  currency?: string;
  category: string;
  tags?: string[];
  platform?: Platform;
}

export interface UpdateListingDto extends Partial<CreateListingDto> {
  status?: ListingStatus;
  externalUrl?: string;
}

export interface CreatePrintJobDto {
  modelId: string;
  quantity: number;
  status?: PrintJobStatus;
}

export interface UpdatePrintJobDto {
  status: PrintJobStatus;
  failureNote?: string;
}

export interface RecordSaleDto {
  listingId: string;
  quantity: number;
  platform: Platform;
  saleDate: string;
}
