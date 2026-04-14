'use client';

import { useState, useEffect, useCallback } from 'react';

interface Click {
  t: string;
  src?: string;
}

interface ProspectData {
  prospect: string;
  total: number;
  lastClick: string | null;
  source: string;
  clicks: Click[];
}

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "A l'instant";
  if (minutes < 60) return `Il y a ${minutes} min`;
  if (hours < 24) return `Il y a ${hours}h`;
  if (days === 1) return 'Hier';
  return `Il y a ${days} jours`;
}

function isHot(dateStr: string | null): boolean {
  if (!dateStr) return false;
  const diff = new Date().getTime() - new Date(dateStr).getTime();
  return diff < 2 * 3600000;
}

export default function AdminPage() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [data, setData] = useState<ProspectData[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<'all' | 'mercier' | 'dumont'>('all');

  const fetchData = useCallback(async (pwd: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/clicks?pwd=${encodeURIComponent(pwd)}`);
      if (res.status === 401) {
        setError('Mot de passe incorrect');
        setAuthenticated(false);
        localStorage.removeItem('admin_pwd');
        return;
      }
      const json = await res.json();
      if (json.error) {
        setError(json.error);
        return;
      }
      setData(json);
      setAuthenticated(true);
      setError('');
      localStorage.setItem('admin_pwd', pwd);
    } catch {
      setError('Erreur de connexion');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('admin_pwd');
    if (saved) {
      setPassword(saved);
      fetchData(saved);
    }
  }, [fetchData]);

  useEffect(() => {
    if (!authenticated) return;
    const interval = setInterval(() => fetchData(password), 30000);
    return () => clearInterval(interval);
  }, [authenticated, password, fetchData]);

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-warm">
        <div className="bg-white p-8 rounded-xl shadow-lg max-w-sm w-full">
          <h1 className="text-xl font-bold text-charcoal mb-6">Tracker — Connexion</h1>
          <form onSubmit={(e) => { e.preventDefault(); fetchData(password); }}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full px-4 py-3 border border-stone rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
            >
              {loading ? '...' : 'Accéder'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const filtered = filter === 'all' ? data : data.filter((p) => p.source === filter);
  const totalClicks = filtered.reduce((sum, p) => sum + p.total, 0);
  const hotProspects = filtered.filter((p) => isHot(p.lastClick));

  const sourceLabel: Record<string, string> = {
    mercier: 'Paysages Mercier',
    dumont: 'Dumont Réno',
  };

  return (
    <div className="min-h-screen bg-warm py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-charcoal">Tracker de clics</h1>
          <button
            onClick={() => fetchData(password)}
            className="text-sm text-primary hover:underline"
          >
            Rafraichir
          </button>
        </div>

        {/* Filtre par source */}
        <div className="flex gap-2 mb-6">
          {(['all', 'mercier', 'dumont'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-white text-text border border-stone hover:border-primary'
              }`}
            >
              {f === 'all' ? 'Tous' : sourceLabel[f]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <div className="text-3xl font-bold text-charcoal">{filtered.length}</div>
            <div className="text-sm text-text-light">Prospects</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <div className="text-3xl font-bold text-charcoal">{totalClicks}</div>
            <div className="text-sm text-text-light">Clics total</div>
          </div>
          <div className="bg-white p-4 rounded-xl shadow-sm text-center">
            <div className="text-3xl font-bold text-accent">{hotProspects.length}</div>
            <div className="text-sm text-text-light">Chauds (&lt;2h)</div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm text-center text-text-light">
            Aucun clic pour le moment
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-sage">
                  <th className="text-left px-6 py-4 text-sm font-medium text-text-light">Prospect</th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-text-light">Clics</th>
                  <th className="text-center px-6 py-4 text-sm font-medium text-text-light">Source</th>
                  <th className="text-right px-6 py-4 text-sm font-medium text-text-light">Dernier clic</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.prospect} className={`border-b border-sage/50 ${isHot(p.lastClick) ? 'bg-orange-50' : ''}`}>
                    <td className="px-6 py-4">
                      <span className="font-medium text-charcoal">
                        {isHot(p.lastClick) && <span className="mr-2" title="Clic récent">🔥</span>}
                        {p.prospect}
                      </span>
                    </td>
                    <td className="text-center px-6 py-4 text-text">{p.total}</td>
                    <td className="text-center px-6 py-4">
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                        p.source === 'mercier'
                          ? 'bg-primary/10 text-primary'
                          : 'bg-accent/10 text-accent'
                      }`}>
                        {p.source === 'mercier' ? 'Mercier' : 'Dumont'}
                      </span>
                    </td>
                    <td className="text-right px-6 py-4 text-sm text-text-light">
                      {p.lastClick ? timeAgo(p.lastClick) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="text-xs text-text-light text-center mt-6">
          Rafraichissement auto toutes les 30s
        </p>
      </div>
    </div>
  );
}
