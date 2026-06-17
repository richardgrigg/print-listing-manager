import React, { useState } from 'react';
import { Listing, Model, Platform } from '../../types';

interface Props {
  models: Model[];
  initial?: Partial<Listing>;
  onSave: (data: Partial<Listing>) => void;
  onPreview: (data: Partial<Listing>) => void;
}

const PLATFORMS: Platform[] = ['Etsy', 'eBay', 'Both'];

export function ListingForm({ models, initial, onSave, onPreview }: Props) {
  const [form, setForm] = useState<Partial<Listing>>({
    title: '',
    description: '',
    price: 0,
    currency: 'GBP',
    category: '',
    tags: [],
    platform: 'Both',
    ...initial,
  });
  const [tagInput, setTagInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (field: keyof Listing, value: unknown) =>
    setForm((f) => ({ ...f, [field]: value }));

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.title?.trim()) e.title = 'Title is required';
    if ((form.title?.length ?? 0) > 140) e.title = 'Title must be 140 characters or fewer';
    if (!form.description?.trim()) e.description = 'Description is required';
    if (!form.modelId) e.modelId = 'Model is required';
    if (!form.price || form.price <= 0) e.price = 'Price must be greater than 0';
    if (!form.category?.trim()) e.category = 'Category is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase();
    if (!tag) return;
    if ((form.tags ?? []).length >= 13) return;
    set('tags', [...(form.tags ?? []), tag]);
    setTagInput('');
  };

  const removeTag = (t: string) =>
    set('tags', (form.tags ?? []).filter((x) => x !== t));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (validate()) onSave(form);
      }}
      aria-label="Listing form"
    >
      <div>
        <label htmlFor="modelId">Model *</label>
        <select
          id="modelId"
          value={form.modelId ?? ''}
          onChange={(e) => set('modelId', e.target.value)}
        >
          <option value="">Select a model…</option>
          {models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name} ({m.sku})
            </option>
          ))}
        </select>
        {errors.modelId && <span role="alert">{errors.modelId}</span>}
      </div>

      <div>
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          maxLength={140}
          value={form.title ?? ''}
          onChange={(e) => set('title', e.target.value)}
        />
        {errors.title && <span role="alert">{errors.title}</span>}
      </div>

      <div>
        <label htmlFor="description">Description *</label>
        <textarea
          id="description"
          maxLength={5000}
          rows={8}
          value={form.description ?? ''}
          onChange={(e) => set('description', e.target.value)}
        />
        {errors.description && <span role="alert">{errors.description}</span>}
      </div>

      <div>
        <label htmlFor="price">Price ({form.currency}) *</label>
        <input
          id="price"
          type="number"
          min={0.01}
          step={0.01}
          value={form.price ?? ''}
          onChange={(e) => set('price', parseFloat(e.target.value))}
        />
        {errors.price && <span role="alert">{errors.price}</span>}
      </div>

      <div>
        <label htmlFor="category">Category *</label>
        <input
          id="category"
          type="text"
          value={form.category ?? ''}
          onChange={(e) => set('category', e.target.value)}
        />
        {errors.category && <span role="alert">{errors.category}</span>}
      </div>

      <div>
        <label htmlFor="platform">Platform</label>
        <select
          id="platform"
          value={form.platform ?? 'Both'}
          onChange={(e) => set('platform', e.target.value as Platform)}
        >
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="tagInput">Tags (max 13)</label>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            id="tagInput"
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
          />
          <button type="button" onClick={addTag}>Add tag</button>
        </div>
        <ul aria-label="Tags">
          {(form.tags ?? []).map((t) => (
            <li key={t}>
              {t}
              <button type="button" aria-label={`Remove tag ${t}`} onClick={() => removeTag(t)}>
                ×
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <button type="button" onClick={() => onPreview(form)}>Preview</button>
        <button type="submit">Save Draft</button>
      </div>
    </form>
  );
}
