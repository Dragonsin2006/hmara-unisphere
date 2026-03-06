import { TrendingUp, Users, BookOpen, Activity, Clock } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function Analytics() {
  const weeklyActivity = [
    { day: 'Mon', hours: 3.5, assignments: 2 },
    { day: 'Tue', hours: 4.2, assignments: 3 },
    { day: 'Wed', hours: 5.1, assignments: 4 },
    { day: 'Thu', hours: 3.8, assignments: 2 },
    { day: 'Fri', hours: 2.5, assignments: 1 },
    { day: 'Sat', hours: 4.5, assignments: 3 },
    { day: 'Sun', hours: 6.0, assignments: 5 },
  ];

  const courseProgress = [
    { course: 'CS101', progress: 75, grade: 88 },
    { course: 'CS201', progress: 60, grade: 85 },
    { course: 'CS301', progress: 80, grade: 92 },
    { course: 'CS205', progress: 70, grade: 87 },
  ];

  const gradeDistribution = [
    { grade: 'A', count: 8, color: '#10b981' },
    { grade: 'B', count: 12, color: '#3b82f6' },
    { grade: 'C', count: 4, color: '#f59e0b' },
    { grade: 'D', count: 1, color: '#ef4444' },
  ];

  const timeSpentByCourse = [
    { course: 'CS101', hours: 24 },
    { course: 'CS201', hours: 32 },
    { course: 'CS301', hours: 28 },
    { course: 'CS205', hours: 20 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">Analytics</h1>
        <p className="text-muted-foreground">Track your academic performance and study patterns</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">+5%</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">88%</h3>
          <p className="text-sm text-muted-foreground">Average Grade</p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-blue-500/10 text-blue-500">This Week</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">29.6h</h3>
          <p className="text-sm text-muted-foreground">Study Time</p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-green-500/10 text-green-500">100%</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">20/20</h3>
          <p className="text-sm text-muted-foreground">Completed Tasks</p>
        </div>

        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <Activity className="w-6 h-6 text-orange-500" />
            </div>
            <span className="text-xs px-2 py-1 rounded-full bg-orange-500/10 text-orange-500">7 days</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-1">42</h3>
          <p className="text-sm text-muted-foreground">Current Streak</p>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Activity Chart */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6">Weekly Study Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyActivity}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" stroke="var(--muted-foreground)" />
              <YAxis stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Bar dataKey="hours" fill="#4f46e5" name="Study Hours" radius={[8, 8, 0, 0]} />
              <Bar dataKey="assignments" fill="#a855f7" name="Assignments" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Grade Distribution */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6">Grade Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={gradeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.grade}: ${entry.count}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="count"
              >
                {gradeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Course Progress */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6">Course Progress</h2>
          <div className="space-y-6">
            {courseProgress.map((course) => (
              <div key={course.course}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{course.course}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-muted-foreground">{course.progress}%</span>
                    <span className="text-sm font-medium text-green-500">{course.grade}%</span>
                  </div>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Spent by Course */}
        <div className="bg-card rounded-2xl p-6 border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-6">Time Spent by Course</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeSpentByCourse} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" stroke="var(--muted-foreground)" />
              <YAxis dataKey="course" type="category" stroke="var(--muted-foreground)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="hours" fill="#4f46e5" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-card rounded-2xl p-6 border border-border">
        <h2 className="text-lg font-semibold text-foreground mb-6">Performance Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
            <h3 className="font-medium text-green-500 mb-2">Strong Performance</h3>
            <p className="text-sm text-foreground">CS301 shows excellent progress with 92% average grade</p>
          </div>
          <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
            <h3 className="font-medium text-blue-500 mb-2">Consistent Study Pattern</h3>
            <p className="text-sm text-foreground">You maintain an average of 4.2 hours daily study time</p>
          </div>
          <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <h3 className="font-medium text-orange-500 mb-2">Area to Focus</h3>
            <p className="text-sm text-foreground">CS201 could benefit from more study time</p>
          </div>
        </div>
      </div>
    </div>
  );
}
