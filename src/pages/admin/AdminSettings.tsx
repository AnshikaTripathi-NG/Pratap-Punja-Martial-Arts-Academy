import { useState } from 'react';
import { FiSave, FiLock, FiMail, FiAlertCircle, FiCheck } from 'react-icons/fi';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

export default function AdminSettings() {
  const { siteSettings, setSiteSettings } = useData();
  const { changePassword, changeEmail, adminEmail } = useAuth();
  const [settings, setSettings] = useState(siteSettings);
  const [saved, setSaved] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const [emailForm, setEmailForm] = useState({ currentPassword: '', newEmail: adminEmail });
  const [emailError, setEmailError] = useState('');
  const [emailSuccess, setEmailSuccess] = useState(false);

  const handleSave = () => {
    setSiteSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess(false);

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      return;
    }
    if (passwordForm.newPassword === passwordForm.currentPassword) {
      setPasswordError('New password must be different from current password');
      return;
    }

    const result = changePassword(passwordForm.currentPassword, passwordForm.newPassword);
    if (result) {
      setPasswordSuccess(true);
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setTimeout(() => setPasswordSuccess(false), 3000);
    } else {
      setPasswordError('Current password is incorrect');
    }
  };

  const handleChangeEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    setEmailSuccess(false);

    if (!emailForm.newEmail.includes('@')) {
      setEmailError('Please enter a valid email address');
      return;
    }

    const result = changeEmail(emailForm.currentPassword, emailForm.newEmail);
    if (result) {
      setEmailSuccess(true);
      setEmailForm({ currentPassword: '', newEmail: emailForm.newEmail });
      setTimeout(() => setEmailSuccess(false), 3000);
    } else {
      setEmailError('Current password is incorrect');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
          <p className="text-gray-500">Manage site settings and contact information</p>
        </div>
        <button onClick={handleSave} className="flex items-center gap-2 px-5 py-2.5 bg-royal-blue text-white rounded-lg hover:bg-royal-blue-dark transition-colors">
          <FiSave /> {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Academy Information</h3>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Academy Name</label><input type="text" value={settings.academyName} onChange={(e) => setSettings({ ...settings, academyName: e.target.value })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Logo URL</label><input type="text" value={settings.logo} onChange={(e) => setSettings({ ...settings, logo: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="https://..." /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Tagline</label><input type="text" value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} className="w-full px-4 py-2 border rounded-lg" /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Contact Information</h3>
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-700 mb-1">Phone</label><input type="text" value={settings.contactInfo.phone} onChange={(e) => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, phone: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
              <div><label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp</label><input type="text" value={settings.contactInfo.whatsapp} onChange={(e) => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, whatsapp: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            </div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Email</label><input type="text" value={settings.contactInfo.email} onChange={(e) => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, email: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Opening Hours</label><input type="text" value={settings.contactInfo.openingHours} onChange={(e) => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, openingHours: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Address</label><textarea rows={2} value={settings.contactInfo.address} onChange={(e) => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, address: e.target.value } })} className="w-full px-4 py-2 border rounded-lg resize-none" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Google Maps Embed URL</label><input type="text" value={settings.contactInfo.mapEmbedUrl} onChange={(e) => setSettings({ ...settings, contactInfo: { ...settings.contactInfo, mapEmbedUrl: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4">Social Media Links</h3>
          <div className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Facebook</label><input type="text" value={settings.socialLinks.facebook || ''} onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, facebook: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Instagram</label><input type="text" value={settings.socialLinks.instagram || ''} onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, instagram: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">YouTube</label><input type="text" value={settings.socialLinks.youtube || ''} onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, youtube: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">Twitter</label><input type="text" value={settings.socialLinks.twitter || ''} onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, twitter: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label><input type="text" value={settings.socialLinks.linkedin || ''} onChange={(e) => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, linkedin: e.target.value } })} className="w-full px-4 py-2 border rounded-lg" /></div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><FiLock className="text-royal-blue" /> Change Password</h3>
          <p className="text-sm text-gray-500 mb-4">Update your admin password for security purposes</p>

          {passwordSuccess && (
            <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-lg text-green-600 text-sm flex items-center gap-2">
              <FiCheck /> Password changed successfully!
            </div>
          )}
          {passwordError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm flex items-center gap-2">
              <FiAlertCircle /> {passwordError}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password *</label>
              <input type="password" required value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Enter current password" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password *</label>
              <input type="password" required value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Enter new password (min 6 characters)" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password *</label>
              <input type="password" required value={passwordForm.confirmPassword} onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Confirm new password" />
            </div>
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-royal-blue text-white rounded-lg hover:bg-royal-blue-dark transition-colors">
              <FiLock /> Change Password
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><FiMail className="text-royal-blue" /> Change Admin Email</h3>
          <p className="text-sm text-gray-500 mb-4">Current email: <span className="font-medium text-gray-700">{adminEmail}</span></p>

          {emailSuccess && (
            <div className="mb-4 p-3 bg-green-50 border border-green-100 rounded-lg text-green-600 text-sm flex items-center gap-2">
              <FiCheck /> Email changed successfully!
            </div>
          )}
          {emailError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm flex items-center gap-2">
              <FiAlertCircle /> {emailError}
            </div>
          )}

          <form onSubmit={handleChangeEmail} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Password *</label>
              <input type="password" required value={emailForm.currentPassword} onChange={(e) => setEmailForm({ ...emailForm, currentPassword: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Enter current password to verify" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Email *</label>
              <input type="email" required value={emailForm.newEmail} onChange={(e) => setEmailForm({ ...emailForm, newEmail: e.target.value })} className="w-full px-4 py-2 border rounded-lg" placeholder="Enter new email address" />
            </div>
            <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-royal-blue text-white rounded-lg hover:bg-royal-blue-dark transition-colors">
              <FiMail /> Change Email
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
