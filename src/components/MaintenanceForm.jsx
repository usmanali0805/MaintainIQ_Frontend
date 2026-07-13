import { useState } from 'react';
import api from '../lib/api';
import { Button, Field, inputClass } from './ui';
import { Plus, Trash2 } from 'lucide-react';

const MaintenanceForm = ({ issueId, onSaved }) => {
  const [inspectionNotes, setInspectionNotes] = useState('');
  const [workPerformed, setWorkPerformed] = useState('');
  const [finalCondition, setFinalCondition] = useState('Good');
  const [parts, setParts] = useState([{ name: '', quantity: 1, cost: 0 }]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const updatePart = (i, key, value) => {
    const next = [...parts];
    next[i][key] = key === 'name' ? value : Number(value);
    setParts(next);
  };

  const addPart = () => setParts([...parts, { name: '', quantity: 1, cost: 0 }]);
  const removePart = (i) => setParts(parts.filter((_, idx) => idx !== i));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/maintenance', {
        issueId,
        inspectionNotes,
        workPerformed,
        finalCondition,
        partsUsed: parts.filter((p) => p.name),
      });
      onSaved();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save maintenance record');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Field label="Inspection Notes">
        <textarea
          required
          rows={2}
          value={inspectionNotes}
          onChange={(e) => setInspectionNotes(e.target.value)}
          placeholder="What did you find during inspection?"
          className={inputClass}
        />
      </Field>
      <Field label="Work Performed">
        <textarea
          required
          rows={2}
          value={workPerformed}
          onChange={(e) => setWorkPerformed(e.target.value)}
          placeholder="What did you do to fix it?"
          className={inputClass}
        />
      </Field>

      <div>
        <span className="block text-xs font-mono uppercase tracking-wide text-muted mb-1.5">Parts Used</span>
        <div className="space-y-2">
          {parts.map((p, i) => (
            <div key={i} className="flex gap-2">
              <input
                placeholder="Part name"
                value={p.name}
                onChange={(e) => updatePart(i, 'name', e.target.value)}
                className={`${inputClass} flex-1`}
              />
              <input
                type="number"
                min="1"
                placeholder="Qty"
                value={p.quantity}
                onChange={(e) => updatePart(i, 'quantity', e.target.value)}
                className={`${inputClass} w-20`}
              />
              <input
                type="number"
                min="0"
                placeholder="Cost"
                value={p.cost}
                onChange={(e) => updatePart(i, 'cost', e.target.value)}
                className={`${inputClass} w-24`}
              />
              <button type="button" onClick={() => removePart(i)} className="text-faint hover:text-led-critical px-2">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <button type="button" onClick={addPart} className="flex items-center gap-1 text-xs text-accent mt-2 hover:underline">
          <Plus size={14} /> Add part
        </button>
      </div>

      <Field label="Final Condition">
        <select value={finalCondition} onChange={(e) => setFinalCondition(e.target.value)} className={inputClass}>
          {['Excellent', 'Good', 'Fair', 'Poor', 'Critical'].map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </Field>

      {error && <p className="text-sm text-led-critical">{error}</p>}

      <Button type="submit" disabled={loading} className="w-full">
        {loading ? 'Saving...' : 'Save Maintenance Record'}
      </Button>
    </form>
  );
};

export default MaintenanceForm;
