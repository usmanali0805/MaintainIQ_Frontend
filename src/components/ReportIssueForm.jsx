import { useState } from 'react';
import api from '../lib/api';
import { Button, Field, inputClass } from './ui';
import { Sparkles, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

const PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

const ReportIssueForm = ({ assetCode, onSubmitted }) => {
  const [complaint, setComplaint] = useState('');
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiUsed, setAiUsed] = useState(false);
  const [aiEdited, setAiEdited] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [causes, setCauses] = useState([]);
  const [checks, setChecks] = useState([]);

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const requestAiSuggestion = async () => {
    if (!complaint.trim()) {
      setAiError('Describe the problem first so AI can analyze it.');
      return;
    }
    setAiLoading(true);
    setAiError('');
    try {
      const res = await api.post('/ai/triage', { assetCode, complaint });
      if (res.data.success && res.data.data) {
        const s = res.data.data;
        setTitle(s.title);
        setCategory(s.category);
        setPriority(s.priority);
        setCauses(s.possibleCauses || []);
        setChecks(s.initialChecks || []);
        setAiUsed(true);
        setAiEdited(false);
      } else {
        setAiError(res.data.message || 'AI triage is unavailable right now — fill in the details manually below.');
      }
    } catch {
      setAiError('AI triage is unavailable right now — fill in the details manually below.');
    } finally {
      setAiLoading(false);
    }
  };

  const markEdited = (setter) => (e) => {
    setter(e.target.value);
    if (aiUsed) setAiEdited(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await api.post('/issues', {
        assetCode,
        title: title || complaint.slice(0, 60),
        description: complaint,
        category,
        priority,
        reporterName,
        reporterContact,
        aiWasSuggested: aiUsed,
        aiWasEdited: aiEdited,
      });
      onSubmitted(res.data.data);
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Could not submit the report. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <Field label="Describe the problem">
        <textarea
          required
          rows={3}
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
          placeholder="e.g. The projector display is flickering and sometimes does not detect HDMI."
          className={inputClass}
        />
      </Field>

      <button
        type="button"
        onClick={requestAiSuggestion}
        disabled={aiLoading}
        className="flex items-center gap-2 text-sm text-accent hover:underline disabled:opacity-50"
      >
        {aiLoading ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
        {aiLoading ? 'Analyzing complaint...' : 'Get AI triage suggestion'}
      </button>

      {aiError && (
        <p className="text-xs text-led-warning bg-led-warning/10 border border-led-warning/30 rounded px-3 py-2 flex items-start gap-2">
          <AlertCircle size={14} className="mt-0.5 shrink-0" /> {aiError}
        </p>
      )}

      {aiUsed && (
        <div className="border border-accent/30 rounded-md p-4 bg-accent/5 space-y-3">
          <p className="flex items-center gap-1.5 text-xs font-mono text-accent uppercase tracking-wide">
            <CheckCircle2 size={13} /> AI Suggestion — review and edit as needed
          </p>

          <Field label="Title">
            <input value={title} onChange={markEdited(setTitle)} className={inputClass} />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Category">
              <input value={category} onChange={markEdited(setCategory)} className={inputClass} />
            </Field>
            <Field label="Priority">
              <select value={priority} onChange={markEdited(setPriority)} className={inputClass}>
                {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </Field>
          </div>

          {causes.length > 0 && (
            <div>
              <p className="text-xs font-mono uppercase text-muted mb-1">Possible Causes</p>
              <ul className="text-sm text-ink/90 list-disc list-inside space-y-0.5">
                {causes.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}
          {checks.length > 0 && (
            <div>
              <p className="text-xs font-mono uppercase text-muted mb-1">Initial Checks</p>
              <ul className="text-sm text-ink/90 list-disc list-inside space-y-0.5">
                {checks.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          )}
          <p className="text-[11px] text-faint">
            These are AI suggestions to help triage — a qualified technician makes the final call, especially for anything safety-related.
          </p>
        </div>
      )}

      {!aiUsed && (
        <div className="grid grid-cols-2 gap-3">
          <Field label="Category (optional)">
            <input value={category} onChange={(e) => setCategory(e.target.value)} className={inputClass} />
          </Field>
          <Field label="Priority">
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className={inputClass}>
              {PRIORITIES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <Field label="Your name (optional)">
          <input value={reporterName} onChange={(e) => setReporterName(e.target.value)} className={inputClass} />
        </Field>
        <Field label="Contact (optional)">
          <input value={reporterContact} onChange={(e) => setReporterContact(e.target.value)} className={inputClass} />
        </Field>
      </div>

      {submitError && <p className="text-sm text-led-critical">{submitError}</p>}

      <Button type="submit" disabled={submitting} className="w-full">
        {submitting ? 'Submitting...' : 'Submit Report'}
      </Button>
    </form>
  );
};

export default ReportIssueForm;
