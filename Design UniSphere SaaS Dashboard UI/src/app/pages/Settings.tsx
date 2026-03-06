import { useState } from 'react';
import { User, Bell, Lock, Globe, Moon, Sun, Shield, Eye, Mail, MessageSquare, ClipboardList, BookOpen, Users, Smartphone } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';

type SettingsSection = 'account' | 'notifications' | 'privacy' | 'appearance' | 'security';

interface Toggle {
  id: string;
  label: string;
  description: string;
  defaultOn: boolean;
  icon?: React.ElementType;
  iconColor?: string;
}

function ToggleSwitch({ id, checked, onChange }: { id: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-11 h-6 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card flex-shrink-0 ${
        checked ? 'bg-primary' : 'bg-switch-background'
      }`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );
}

const NAV_ITEMS: { icon: React.ElementType; label: string; id: SettingsSection; color: string }[] = [
  { icon: User, label: 'Account', id: 'account', color: 'text-primary' },
  { icon: Bell, label: 'Notifications', id: 'notifications', color: 'text-accent' },
  { icon: Eye, label: 'Privacy', id: 'privacy', color: 'text-orange-500' },
  { icon: Globe, label: 'Appearance', id: 'appearance', color: 'text-green-500' },
  { icon: Shield, label: 'Security', id: 'security', color: 'text-red-500' },
];

export function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { user, updateUser } = useUser();
  const [activeSection, setActiveSection] = useState<SettingsSection>('account');
  const [accountSaved, setAccountSaved] = useState(false);

  // Notification toggles
  const [notifToggles, setNotifToggles] = useState<Record<string, boolean>>({
    assignment_alerts: true,
    grade_updates: true,
    message_alerts: true,
    announcements: true,
    group_activity: false,
    email_notifications: true,
    push_notifications: false,
    weekly_digest: true,
  });

  // Privacy toggles
  const [privacyToggles, setPrivacyToggles] = useState<Record<string, boolean>>({
    profile_visibility: true,
    activity_status: true,
    email_visibility: false,
    course_enrollment: true,
  });

  const toggleNotif = (id: string) => (v: boolean) =>
    setNotifToggles(prev => ({ ...prev, [id]: v }));

  const togglePrivacy = (id: string) => (v: boolean) =>
    setPrivacyToggles(prev => ({ ...prev, [id]: v }));

  const [accountForm, setAccountForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });

  const handleAccountSave = async () => {
    updateUser(accountForm);
    setAccountSaved(true);
    setTimeout(() => setAccountSaved(false), 3000);
  };

  const NOTIF_GROUPS: { title: string; items: Toggle[] }[] = [
    {
      title: 'In-App Alerts',
      items: [
        { id: 'assignment_alerts', label: 'Assignment Deadlines', description: 'Alerts about upcoming and overdue assignments', icon: ClipboardList, iconColor: 'text-orange-500', defaultOn: true },
        { id: 'grade_updates', label: 'Grade Updates', description: 'Receive alerts when grades are posted', icon: BookOpen, iconColor: 'text-green-500', defaultOn: true },
        { id: 'message_alerts', label: 'New Messages', description: 'Be notified of new chat messages and mentions', icon: MessageSquare, iconColor: 'text-blue-500', defaultOn: true },
        { id: 'announcements', label: 'Course Announcements', description: 'Stay updated with course news and updates', icon: Bell, iconColor: 'text-accent', defaultOn: true },
        { id: 'group_activity', label: 'Group Activity', description: 'Get updates from your study groups', icon: Users, iconColor: 'text-primary', defaultOn: false },
      ],
    },
    {
      title: 'Email & Push',
      items: [
        { id: 'email_notifications', label: 'Email Notifications', description: 'Receive notifications via email', icon: Mail, iconColor: 'text-primary', defaultOn: true },
        { id: 'push_notifications', label: 'Push Notifications', description: 'Notifications on your device', icon: Smartphone, iconColor: 'text-green-500', defaultOn: false },
        { id: 'weekly_digest', label: 'Weekly Digest', description: 'Summary of your weekly academic activity', icon: Globe, iconColor: 'text-orange-500', defaultOn: true },
      ],
    },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground mb-1">Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl border border-border p-3 sticky top-24">
            <nav className="space-y-1">
              {NAV_ITEMS.map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                      activeSection === item.id
                        ? 'bg-primary/10 text-primary font-medium'
                        : 'text-foreground hover:bg-secondary'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${activeSection === item.id ? 'text-primary' : item.color}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 space-y-5">
          {/* ── Account ── */}
          {activeSection === 'account' && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">Account Settings</h2>
                  <p className="text-sm text-muted-foreground">Manage your account information</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={accountForm.name}
                    onChange={e => setAccountForm(p => ({ ...p, name: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={accountForm.email}
                    onChange={e => setAccountForm(p => ({ ...p, email: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={accountForm.phone}
                    onChange={e => setAccountForm(p => ({ ...p, phone: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleAccountSave}
                    className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 active:scale-95 transition-all"
                  >
                    Save Changes
                  </button>
                  {accountSaved && (
                    <span className="text-sm text-green-500 font-medium flex items-center gap-1">
                      ✓ Saved successfully
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── Notifications ── */}
          {activeSection === 'notifications' && (
            <div className="space-y-5">
              <div className="bg-card rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Bell className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-foreground">Notification Preferences</h2>
                    <p className="text-sm text-muted-foreground">Choose exactly what you want to be notified about</p>
                  </div>
                </div>

                {NOTIF_GROUPS.map(group => (
                  <div key={group.title} className="mb-6 last:mb-0">
                    <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">{group.title}</h3>
                    <div className="space-y-2">
                      {group.items.map(item => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.id}
                            className="flex items-center gap-4 p-4 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
                          >
                            {Icon && (
                              <div className="w-9 h-9 rounded-lg bg-card flex items-center justify-center flex-shrink-0">
                                <Icon className={`w-4 h-4 ${item.iconColor}`} />
                              </div>
                            )}
                            <div className="flex-1">
                              <h4 className="text-sm font-medium text-foreground">{item.label}</h4>
                              <p className="text-xs text-muted-foreground mt-0.5">{item.description}</p>
                            </div>
                            <ToggleSwitch
                              id={item.id}
                              checked={notifToggles[item.id] ?? item.defaultOn}
                              onChange={toggleNotif(item.id)}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Privacy ── */}
          {activeSection === 'privacy' && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-orange-500" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">Privacy Settings</h2>
                  <p className="text-sm text-muted-foreground">Control your privacy and visibility preferences</p>
                </div>
              </div>
              <div className="space-y-2">
                {[
                  { id: 'profile_visibility', label: 'Profile Visibility', description: 'Make your profile visible to other students and teachers' },
                  { id: 'activity_status', label: 'Activity Status', description: 'Show when you are online to your classmates' },
                  { id: 'email_visibility', label: 'Email Visibility', description: 'Allow others to see your email address on your profile' },
                  { id: 'course_enrollment', label: 'Course Enrollment', description: 'Show your enrolled courses on your public profile' },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 rounded-xl bg-secondary">
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-foreground mb-0.5">{item.label}</h4>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <ToggleSwitch
                      id={item.id}
                      checked={privacyToggles[item.id]}
                      onChange={togglePrivacy(item.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Appearance ── */}
          {activeSection === 'appearance' && (
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-green-500" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-foreground">Appearance</h2>
                  <p className="text-sm text-muted-foreground">Customize how UniSphere looks for you</p>
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-3">Theme</label>
                  <div className="grid grid-cols-2 gap-4">
                    <button
                      onClick={() => theme === 'dark' && toggleTheme()}
                      className={`p-5 rounded-xl border-2 transition-all text-left ${
                        theme === 'light' ? 'border-primary bg-primary/5 shadow-sm' : 'border-border bg-secondary hover:bg-secondary/80'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center mb-3 shadow-sm">
                        <Sun className="w-5 h-5 text-amber-500" />
                      </div>
                      <div className="text-sm font-medium text-foreground">Light Mode</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Clean and bright interface</div>
                    </button>
                    <button
                      onClick={() => theme === 'light' && toggleTheme()}
                      className={`p-5 rounded-xl border-2 transition-all text-left ${
                        theme === 'dark' ? 'border-primary bg-primary/5 shadow-sm' : 'border-border bg-secondary hover:bg-secondary/80'
                      }`}
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#1e293b] border border-[#374869] flex items-center justify-center mb-3">
                        <Moon className="w-5 h-5 text-indigo-400" />
                      </div>
                      <div className="text-sm font-medium text-foreground">Dark Mode</div>
                      <div className="text-xs text-muted-foreground mt-0.5">Easy on the eyes at night</div>
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Language</label>
                  <select className="w-full px-4 py-2.5 rounded-xl bg-secondary border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm">
                    <option>English (US)</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Chinese (Simplified)</option>
                    <option>Arabic</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* ── Security ── */}
          {activeSection === 'security' && (
            <div className="space-y-4">
              <div className="bg-card rounded-2xl border border-border p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-foreground">Security</h2>
                    <p className="text-sm text-muted-foreground">Manage your account security and access</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-foreground mb-1">Change Password</h3>
                        <p className="text-xs text-muted-foreground">Update your password to keep your account secure</p>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-medium hover:bg-primary/90 transition-colors">
                        Change
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-foreground mb-1">Two-Factor Authentication</h3>
                        <p className="text-xs text-muted-foreground">Add an extra layer of security to your account</p>
                      </div>
                      <button className="px-4 py-2 rounded-lg border border-border text-foreground text-xs font-medium hover:bg-background transition-colors">
                        Enable 2FA
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-secondary">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-foreground mb-1">Active Sessions</h3>
                        <p className="text-xs text-muted-foreground">2 devices currently logged in</p>
                      </div>
                      <button className="px-4 py-2 rounded-lg border border-border text-foreground text-xs font-medium hover:bg-background transition-colors">
                        Manage
                      </button>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-sm font-medium text-red-500 mb-1">Delete Account</h3>
                        <p className="text-xs text-foreground">Permanently delete your account and all associated data</p>
                      </div>
                      <button className="px-4 py-2 rounded-lg bg-red-500 text-white text-xs font-medium hover:bg-red-600 transition-colors">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
