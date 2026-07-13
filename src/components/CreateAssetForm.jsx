import { useState } from 'react';
import api from '../lib/api';
import { Button, Field, inputClass } from './ui';

const CATEGORIES = ['Electronics', 'HVAC', 'Furniture', 'Plumbing', 'Electrical', 'Machinery', 'IT Equipment', 'Other'];

const CreateAssetForm = ({ onCreated, onCancel }) => {
  const [form, setForm] = useState({
    name: '',
    category: 'Electronics',
    location: '',
    condition: 'Good',
    model: '',
    serialNumber: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/assets', form);
      onCreated(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create asset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Asset Name">
        <input required value={form.name} onChange={update('name')} placeholder="Classroom Projector 01" className={inputClass} />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Category">
          <select value={form.category} onChange={update('category')} className={inputClass}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label="Condition">
          <select value={form.condition} onChange={update('condition')} className={inputClass}>
            {['Excellent', 'Good', 'Fair', 'Poor', 'Critical'].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Location">
        <input required value={form.location} onChange={update('location')} placeholder="Room 204, Block A" className={inputClass} />
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Model (optional)">
          <input value={form.model} onChange={update('model')} placeholder="Epson EB-X05" className={inputClass} />
        </Field>
        <Field label="Serial Number (optional)">
          <input value={form.serialNumber} onChange={update('serialNumber')} placeholder="Private — never public" className={inputClass} />
        </Field>
      </div>

      {error && <p className="text-sm text-led-critical">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={loading}>{loading ? 'Registering...' : 'Register Asset'}</Button>
      </div>
    </form>
  );
};

export default CreateAssetForm;
