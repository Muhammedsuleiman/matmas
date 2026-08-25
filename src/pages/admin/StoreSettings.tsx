import { useState, useEffect } from 'react';
import { Input, Textarea } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { getStoreSettings, updateStoreSettings } from '../../services/storeSettings';
import { showToast } from '../../components/ui/Toast';

export default function AdminStoreSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getStoreSettings()
      .then(setSettings)
      .catch(() => showToast('error', 'Failed to load settings'))
      .finally(() => setLoading(false));
  }, []);

  const update = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateStoreSettings(settings);
      showToast('success', 'Settings saved successfully');
    } catch {
      showToast('error', 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="text-center py-12 text-bark-500">Loading settings...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-heading font-bold text-bark-800 mb-6">Store Settings</h1>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Business Information</h2>
          <Input label="Business Name" value={settings.business_name || ''} onChange={e => update('business_name', e.target.value)} />
          <Input label="Phone" value={settings.phone || ''} onChange={e => update('phone', e.target.value)} />
          <Input label="WhatsApp Number" value={settings.whatsapp || ''} onChange={e => update('whatsapp', e.target.value)} placeholder="+234..." />
          <Input label="Email" value={settings.email || ''} onChange={e => update('email', e.target.value)} type="email" />
          <Input label="Location" value={settings.location || ''} onChange={e => update('location', e.target.value)} />
          <Input label="Opening Hours" value={settings.opening_hours || ''} onChange={e => update('opening_hours', e.target.value)} />
        </div>

        <div className="bg-white rounded-2xl border border-bark-100 p-6 space-y-4">
          <h2 className="font-semibold text-bark-800">Social Media</h2>
          <Input label="Instagram URL" value={settings.instagram || ''} onChange={e => update('instagram', e.target.value)} placeholder="https://..." />
          <Input label="Facebook URL" value={settings.facebook || ''} onChange={e => update('facebook', e.target.value)} placeholder="https://..." />
          <Input label="TikTok URL" value={settings.tiktok || ''} onChange={e => update('tiktok', e.target.value)} placeholder="https://..." />
        </div>

        <Button type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Settings'}
        </Button>
      </form>
    </div>
  );
}
