import { Users, BookOpen, TrendingUp, Activity, UserCheck, FileText } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export function AdminDashboard() {
  const userActivityData = [
    { month: 'Jan', students: 1200, teachers: 45, courses: 78 },
    { month: 'Feb', students: 1350, teachers: 48, courses: 82 },
    { month: 'Mar', students: 1500, teachers: 52, courses: 90 },
  ];

  const courseEnrollmentData = [
    { name: 'CS101', students: 120 },
    { name: 'CS201', students: 85 },
    { name: 'CS301', students: 95 },
    { name: 'CS401', students: 60 },
    { name: 'CS501', students: 45 },
  ];

  const recentActivities = [
    { id: 1, user: 'Dr. Sarah Johnson', action: 'Created new course CS502', time: '10 min ago', type: 'course' },
    { id: 2, user: 'Alice Cooper', action: 'Enrolled in CS301', time: '25 min ago', type: 'enrollment' },
    { id: 3, user: 'Prof. Michael Chen', action: 'Published assignment in CS201', time: '1 hour ago', type: 'assignment' },
    { id: 4, user: 'System', action: 'Backup completed successfully', time: '2 hours ago', type: 'system' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">System overview and management panel.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">+12%</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">1,520</h3>
          <p className="text-sm text-muted-foreground">Total Students</p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-accent" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">+5%</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">52</h3>
          <p className="text-sm text-muted-foreground">Active Teachers</p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">+8%</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">90</h3>
          <p className="text-sm text-muted-foreground">Total Courses</p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">+15%</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">89%</h3>
          <p className="text-sm text-muted-foreground">System Uptime</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Activity Chart */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6">User Activity Trends</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={userActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Line type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={2} />
              <Line type="monotone" dataKey="teachers" stroke="#a855f7" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Course Enrollment Chart */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6">Course Enrollment</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={courseEnrollmentData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="students" fill="#4f46e5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* System Stats & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2">
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activity.type === 'course' ? 'bg-primary/10' :
                    activity.type === 'enrollment' ? 'bg-accent/10' :
                    activity.type === 'assignment' ? 'bg-green-500/10' :
                    'bg-orange-500/10'
                  }`}>
                    {activity.type === 'course' && <BookOpen className="w-5 h-5 text-primary" />}
                    {activity.type === 'enrollment' && <Users className="w-5 h-5 text-accent" />}
                    {activity.type === 'assignment' && <FileText className="w-5 h-5 text-green-500" />}
                    {activity.type === 'system' && <Activity className="w-5 h-5 text-orange-500" />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* System Health */}
        <div>
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h2 className="text-lg font-semibold text-foreground mb-6">System Health</h2>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">Database</span>
                  <span className="text-xs text-green-500">Healthy</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '95%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">API Server</span>
                  <span className="text-xs text-green-500">Healthy</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '98%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">Storage</span>
                  <span className="text-xs text-orange-500">Warning</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500" style={{ width: '78%' }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">Memory</span>
                  <span className="text-xs text-green-500">Healthy</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: '65%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
