import { useState, useRef } from 'react';
import {
  User, Mail, Phone, MapPin, BookOpen, Award,
  Camera, Check, Eye, EyeOff, Lock, Palette, Save,
} from 'lucide-react';
import { useUser } from '../contexts/UserContext';
import { useTheme } from '../contexts/ThemeContext';

const DEPARTMENTS = [
  'Computer Science', 'Mathematics', 'Physics', 'Chemistry',
  'Biology', 'Engineering', 'Business', 'Arts & Humanities', 'Social Sciences',
];

const AVATAR_COLORS = [
  { label: 'Indigo→Purple', value: 'from-indigo-500 to-purple-600' },
  { label: 'Blue→Cyan', value: 'from-blue-500 to-cyan-500' },
  { label: 'Green→Emerald', value: 'from-green-500 to-emerald-500' },
  { label: 'Pink→Rose', value: 'from-pink-500 to-rose-500' },
  { label: 'Orange→Red', value: 'from-orange-500 to-red-500' },
  { label: 'Teal→Blue', value: 'from-teal-500 to-blue-500' },
];

export function Profile() {
  const { user, updateUser } = useUser();
  const { theme, toggleTheme } = useTheme();

  // Form state
  const [form, setForm] = useState({ ...user });
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Password change state
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [pwForm, setPwForm] = useState({ current: '', newPw: '', confirm: '' });
  const [pwError, setPwError] = useState('');
  const [pwSaved, setPwSaved] = useState(false);

  // Avatar upload
  const fileInputRef = useRef<HTMLInputElement>(null);

  const initials = form.name.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleField = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    setSaveStatus('idle');
  };

  const handleAvatarColor = (color: string) => {
    setForm(prev => ({ ...prev, avatarColor: color }));
    setSaveStatus('idle');
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      setForm(prev => ({ ...prev, avatarUrl: ev.target?.result as string }));
      setSaveStatus('idle');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setSaveStatus('saving');
    await new Promise(r => setTimeout(r, 800));
    updateUser(form);
    setSaveStatus('saved');
    setTimeout(() => setSaveStatus('idle'), 3000);
  };

  const handlePasswordSave = () => {
    setPwError('');
    if (!pwForm.current) return setPwError('Please enter your current password.');
    if (pwForm.newPw.length < 8) return setPwError('New password must be at least 8 characters.');
    if (pwForm.newPw !== pwForm.confirm) return setPwError('Passwords do not match.');
    setPwSaved(true);
    setPwForm({ current: '', newPw: '', confirm: '' });
    setTimeout(() => { setPwSaved(false); setShowPasswordSection(false); }, 2000);
  };

  const enrolledCourses = [
    { id: 1, name: 'Introduction to Computer Science', code: 'CS101', progress: 72 },
    { id: 2, name: 'Data Structures & Algorithms', code: 'CS201', progress: 55 },
    { id: 3, name: 'Web Development', code: 'CS301', progress: 80 },
    { id: 4, name: 'Database Systems', code: 'CS205', progress: 65 },
  ];

  const achievements = [
    { id: 1, title: "Dean's List", description: 'Fall 2025 Semester', icon: '🏆' },
    { id: 2, title: 'Perfect Attendance', description: 'Spring 2025', icon: '✨' },
    { id: 3, title: 'Top Performer', description: 'CS201', icon: '🌟' },
    { id: 4, title: 'Team Player', description: 'Group Projects', icon: '🤝' },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground mb-1">My Profile</h1>
          <p className="text-sm text-muted-foreground">Manage your personal information and preferences</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saveStatus === 'saving'}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
            saveStatus === 'saved'
              ? 'bg-green-500 text-white'
              : 'bg-primary text-white hover:bg-primary/90 active:scale-95'
          } disabled:opacity-60`}
        >
          {saveStatus === 'saved' ? (
            <><Check className="w-4 h-4" /> Saved!</>
          ) : saveStatus === 'saving' ? (
            <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving…</>
          ) : (
            <><Save className="w-4 h-4" /> Save Changes</>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-1 space-y-5">
          {/* Avatar Card */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Profile Picture</h3>
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${form.avatarColor} flex items-center justify-center text-white text-2xl font-bold shadow-lg overflow-hidden`}>
                  {form.avatarUrl ? (
                    <img src={form.avatarUrl} alt={form.name} className="w-full h-full object-cover" />
                  ) : (
                    initials
                  )}
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary/90 transition-colors"
                >
                  <Camera className="w-4 h-4" />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="text-sm text-primary hover:text-primary/80 transition-colors"
              >
                Upload Photo
              </button>
            </div>

            {/* Avatar Color Picker */}
            {!form.avatarUrl && (
              <div className="mt-4">
                <p className="text-xs text-muted-foreground mb-3">Avatar color</p>
                <div className="grid grid-cols-3 gap-2">
                  {AVATAR_COLORS.map(c => (
                    <button
                      key={c.value}
                      onClick={() => handleAvatarColor(c.value)}
                      className={`h-8 rounded-lg bg-gradient-to-br ${c.value} transition-all hover:scale-105 active:scale-95 ${
                        form.avatarColor === c.value ? 'ring-2 ring-primary ring-offset-2 ring-offset-card' : ''
                      }`}
                      title={c.label}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Academic Info (read-only) */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4">Academic Information</h3>
            <div className="space-y-3">
              {[
                { label: 'Student ID', value: user.studentId },
                { label: 'Major', value: user.major },
                { label: 'Year', value: user.year },
                { label: 'GPA', value: user.gpa, highlight: true },
                { label: 'Enrolled', value: user.enrollmentDate },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                  <span className={`text-xs font-medium ${item.highlight ? 'text-primary' : 'text-foreground'}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Theme Preference */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Palette className="w-4 h-4 text-accent" />
              Theme Preference
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => theme === 'dark' && toggleTheme()}
                className={`p-3 rounded-xl border-2 transition-all text-center ${
                  theme === 'light' ? 'border-primary bg-primary/5' : 'border-border bg-secondary hover:bg-secondary/80'
                }`}
              >
                <div className="text-lg mb-1">☀️</div>
                <div className="text-xs font-medium text-foreground">Light</div>
              </button>
              <button
                onClick={() => theme === 'light' && toggleTheme()}
                className={`p-3 rounded-xl border-2 transition-all text-center ${
                  theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border bg-secondary hover:bg-secondary/80'
                }`}
              >
                <div className="text-lg mb-1">🌙</div>
                <div className="text-xs font-medium text-foreground">Dark</div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Personal Info */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              Personal Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleField('name')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="email"
                    value={form.email}
                    onChange={handleField('email')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={handleField('phone')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={form.location}
                    onChange={handleField('location')}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Department</label>
                <select
                  value={form.department}
                  onChange={handleField('department')}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                >
                  {DEPARTMENTS.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-muted-foreground mb-1.5">Bio</label>
                <textarea
                  value={form.bio}
                  onChange={handleField('bio')}
                  rows={3}
                  placeholder="Tell us a bit about yourself..."
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm resize-none"
                />
                <p className="text-xs text-muted-foreground mt-1">{form.bio.length}/200 characters</p>
              </div>
            </div>
          </div>

          {/* Password Change */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Lock className="w-4 h-4 text-orange-500" />
                Change Password
              </h3>
              <button
                onClick={() => { setShowPasswordSection(!showPasswordSection); setPwError(''); }}
                className="text-xs text-primary hover:text-primary/80 transition-colors"
              >
                {showPasswordSection ? 'Cancel' : 'Change Password'}
              </button>
            </div>

            {!showPasswordSection && (
              <p className="text-sm text-muted-foreground">
                Keep your account secure with a strong password.
                <button onClick={() => setShowPasswordSection(true)} className="text-primary hover:text-primary/80 ml-1 transition-colors">
                  Update now →
                </button>
              </p>
            )}

            {showPasswordSection && (
              <div className="space-y-4">
                {pwSaved && (
                  <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 text-green-600 text-sm">
                    <Check className="w-4 h-4" />
                    Password updated successfully!
                  </div>
                )}
                {pwError && (
                  <div className="p-3 rounded-lg bg-red-500/10 text-red-500 text-sm">
                    {pwError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Current Password</label>
                  <div className="relative">
                    <input
                      type={showCurrentPw ? 'text' : 'password'}
                      value={pwForm.current}
                      onChange={e => setPwForm(p => ({ ...p, current: e.target.value }))}
                      placeholder="••••••••"
                      className="w-full pl-4 pr-10 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPw(!showCurrentPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">New Password</label>
                  <div className="relative">
                    <input
                      type={showNewPw ? 'text' : 'password'}
                      value={pwForm.newPw}
                      onChange={e => setPwForm(p => ({ ...p, newPw: e.target.value }))}
                      placeholder="Min. 8 characters"
                      className="w-full pl-4 pr-10 py-2.5 rounded-lg bg-secondary border border-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPw(!showNewPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {pwForm.newPw && (
                    <div className="mt-2 flex gap-1">
                      {[...Array(4)].map((_, i) => (
                        <div key={i} className={`h-1 flex-1 rounded-full ${
                          pwForm.newPw.length > i * 2 + 2 ? (pwForm.newPw.length >= 12 ? 'bg-green-500' : pwForm.newPw.length >= 8 ? 'bg-orange-500' : 'bg-red-500') : 'bg-secondary'
                        }`} />
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted-foreground mb-1.5">Confirm New Password</label>
                  <input
                    type="password"
                    value={pwForm.confirm}
                    onChange={e => setPwForm(p => ({ ...p, confirm: e.target.value }))}
                    placeholder="••••••••"
                    className={`w-full pl-4 pr-4 py-2.5 rounded-lg bg-secondary border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary text-sm ${
                      pwForm.confirm && pwForm.confirm !== pwForm.newPw ? 'border-red-500' : 'border-input'
                    }`}
                  />
                </div>
                <button
                  onClick={handlePasswordSave}
                  className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary/90 active:scale-95 transition-all"
                >
                  Update Password
                </button>
              </div>
            )}
          </div>

          {/* Enrolled Courses */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" />
              Enrolled Courses
            </h3>
            <div className="space-y-3">
              {enrolledCourses.map(course => (
                <div key={course.id} className="p-4 rounded-xl bg-secondary">
                  <div className="flex items-center justify-between mb-2.5">
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{course.name}</h4>
                      <p className="text-xs text-muted-foreground">{course.code}</p>
                    </div>
                    <span className="text-sm font-semibold text-primary">{course.progress}%</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-700"
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h3 className="text-sm font-semibold text-foreground mb-5 flex items-center gap-2">
              <Award className="w-4 h-4 text-accent" />
              Achievements
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {achievements.map(a => (
                <div key={a.id} className="flex items-center gap-3 p-4 rounded-xl bg-secondary">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl flex-shrink-0">
                    {a.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-foreground">{a.title}</h4>
                    <p className="text-xs text-muted-foreground">{a.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save Button (bottom) */}
          {saveStatus === 'saved' && (
            <div className="flex items-center gap-2 p-4 rounded-xl bg-green-500/10 text-green-600 border border-green-500/20">
              <Check className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium">Your profile has been saved successfully!</p>
            </div>
          )}
          <div className="flex justify-end">
            <button
              onClick={handleSave}
              disabled={saveStatus === 'saving'}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium transition-all ${
                saveStatus === 'saved'
                  ? 'bg-green-500 text-white'
                  : 'bg-primary text-white hover:bg-primary/90 active:scale-95'
              } disabled:opacity-60`}
            >
              {saveStatus === 'saved' ? (
                <><Check className="w-4 h-4" /> Profile Saved</>
              ) : saveStatus === 'saving' ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving…</>
              ) : (
                <><Save className="w-4 h-4" /> Save Changes</>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}