import { useState, useEffect } from 'react';
import { useAgeGroups } from '../../hooks/useAgeGroups';
import { updateAgeGroup } from '../../services/ageGroups';
import { showToast } from '../../components/ui/Toast';
import { Pencil, Check, X } from 'lucide-react';

export default function AdminAgeGroups() {
  const { ageGroups, loading, refetch } = useAgeGroups();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');

  const startEdit = (ag: typeof ageGroups[0]) => {
    setEditingId(ag.id);
    setEditName(ag.name);
    setEditDescription(ag.description || '');
  };

  const saveEdit = async (id: string) => {
    try {
      await updateAgeGroup(id, { name: editName, description: editDescription || null });
      showToast('success', 'Age group updated');
      setEditingId(null);
      refetch();
    } catch {
      showToast('error', 'Failed to update');
    }
  };

  if (loading) return <div className="text-center py-12 text-bark-500">Loading...</div>;

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold text-bark-800 mb-6">Age Groups</h1>

      <div className="grid gap-4">
        {ageGroups.map(ag => (
          <div key={ag.id} className="bg-white rounded-2xl border border-bark-100 p-5">
            {editingId === ag.id ? (
              <div className="space-y-3">
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-bark-200 text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={editDescription}
                  onChange={e => setEditDescription(e.target.value)}
                  placeholder="Description (optional)"
                  className="w-full px-3 py-2 rounded-xl border border-bark-200 text-sm focus:ring-2 focus:ring-bark-400 focus:outline-none"
                />
                <div className="flex gap-2">
                  <button onClick={() => saveEdit(ag.id)} className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white text-sm rounded-lg hover:bg-green-600">
                    <Check size={14} /> Save
                  </button>
                  <button onClick={() => setEditingId(null)} className="flex items-center gap-1 px-3 py-1.5 border border-bark-200 text-bark-600 text-sm rounded-lg hover:bg-warm-100">
                    <X size={14} /> Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-bark-800">{ag.name}</h3>
                  <p className="text-sm text-bark-500">{ag.min_age} – {ag.max_age} years{ag.description ? ` — ${ag.description}` : ''}</p>
                </div>
                <button onClick={() => startEdit(ag)} className="p-2 rounded-lg hover:bg-warm-100 text-bark-400 hover:text-bark-700">
                  <Pencil size={14} />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
