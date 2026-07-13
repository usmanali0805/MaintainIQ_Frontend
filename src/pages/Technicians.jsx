import { useEffect, useState } from 'react';
import api from '../lib/api';
import { Card, Loader, EmptyState } from '../components/ui';
import { Wrench } from 'lucide-react';

const Technicians = () => {
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/users', { params: { role: 'technician' } }).then((res) => {
      setTechnicians(res.data.data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <div className="mb-6">
        <p className="font-mono text-[11px] tracking-widest text-accent mb-1">FIELD TEAM</p>
        <h1 className="font-display font-bold text-2xl text-ink">Technicians</h1>
      </div>

      {loading ? (
        <Loader label="Loading team roster" />
      ) : technicians.length === 0 ? (
        <EmptyState title="No technicians yet" description="Technicians appear here once they register." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {technicians.map((t) => (
            <Card key={t._id} className="p-5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                <Wrench size={18} />
              </div>
              <div>
                <p className="text-ink font-medium">{t.name}</p>
                <p className="text-xs font-mono text-faint">{t.email}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Technicians;
