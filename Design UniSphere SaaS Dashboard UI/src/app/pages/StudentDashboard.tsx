import { BookOpen, ClipboardList, TrendingUp, Users, Calendar, Clock, CheckCircle2, AlertCircle, Flame, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';
import { useUser } from '../contexts/UserContext';

// ─── Attendance Ring Component ────────────────────────────────────────────────
function AttendanceRing({ pct }: { pct: number }) {
  const r = 38;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  const color = pct >= 85 ? '#10b981' : pct >= 70 ? '#f59e0b' : '#ef4444';
  return (
    <svg width="96" height="96" viewBox="0 0 96 96" className="drop-shadow-sm">
      <circle cx="48" cy="48" r={r} fill="none" stroke="var(--secondary)" strokeWidth="8" />
      <circle
        cx="48" cy="48" r={r}
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 48 48)"
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
      <text x="48" y="44" textAnchor="middle" fill="var(--foreground)" fontSize="15" fontWeight="700">{pct}%</text>
      <text x="48" y="58" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9">Attendance</text>
    </svg>
  );
}

// ─── Grade Bar Component ──────────────────────────────────────────────────────
function GradeBar({ course, grade, color }: { course: string; grade: number; color: string }) {
  const letter = grade >= 93 ? 'A' : grade >= 90 ? 'A-' : grade >= 87 ? 'B+' : grade >= 83 ? 'B' : grade >= 80 ? 'B-' : 'C+';
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm text-foreground font-medium">{course}</span>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>{letter}</span>
          <span className="text-xs text-muted-foreground">{grade}%</span>
        </div>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color.includes('green') ? 'bg-green-500' : color.includes('blue') ? 'bg-blue-500' : color.includes('purple') ? 'bg-purple-500' : 'bg-orange-500'}`}
          style={{ width: `${grade}%` }}
        />
      </div>
    </div>
  );
}

export function StudentDashboard() {
  const { user } = useUser();
  const firstName = user.name.split(' ')[0];

  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const enrolledCourses = [
    { id: 1, name: 'Intro to Computer Science', code: 'CS101', teacher: 'Dr. Sarah Johnson', progress: 72, color: 'from-blue-500 to-cyan-500', bg: 'from-blue-500/10 to-cyan-500/10' },
    { id: 2, name: 'Data Structures & Algorithms', code: 'CS201', teacher: 'Prof. Michael Chen', progress: 55, color: 'from-purple-500 to-pink-500', bg: 'from-purple-500/10 to-pink-500/10' },
    { id: 3, name: 'Web Development', code: 'CS301', teacher: 'Dr. Emily Davis', progress: 80, color: 'from-green-500 to-emerald-500', bg: 'from-green-500/10 to-emerald-500/10' },
    { id: 4, name: 'Database Systems', code: 'CS205', teacher: 'Prof. James Wilson', progress: 65, color: 'from-orange-500 to-red-500', bg: 'from-orange-500/10 to-red-500/10' },
  ];

  const upcomingDeadlines = [
    { id: 1, title: 'Lab Report 3', course: 'CS101', daysLeft: 2, status: 'urgent' },
    { id: 2, title: 'Binary Tree Implementation', course: 'CS201', daysLeft: 4, status: 'upcoming' },
    { id: 3, title: 'React Portfolio Project', course: 'CS301', daysLeft: 7, status: 'in-progress' },
    { id: 4, title: 'SQL Query Assignment', course: 'CS205', daysLeft: 9, status: 'upcoming' },
  ];

  const recentActivity = [
    { id: 1, action: 'Submitted Lab Report 2', course: 'CS101', time: '2h ago', icon: CheckCircle2, iconColor: 'text-green-500' },
    { id: 2, action: 'Joined Algorithm Study Group', course: 'CS201', time: '5h ago', icon: Users, iconColor: 'text-blue-500' },
    { id: 3, action: 'Completed CSS Quiz — 9/10', course: 'CS301', time: '1d ago', icon: CheckCircle2, iconColor: 'text-green-500' },
    { id: 4, action: 'Posted in DB discussion', course: 'CS205', time: '2d ago', icon: BookOpen, iconColor: 'text-primary' },
  ];

  const onlineClassmates = [
    { id: 1, name: 'Alice Cooper', avatar: 'AC', activity: 'CS201 lecture', color: 'from-pink-500 to-rose-500' },
    { id: 2, name: 'Bob Martin', avatar: 'BM', activity: 'Studying', color: 'from-blue-500 to-indigo-500' },
    { id: 3, name: 'Carol White', avatar: 'CW', activity: 'CS301 project', color: 'from-purple-500 to-violet-500' },
    { id: 4, name: 'David Lee', avatar: 'DL', activity: 'Office hours', color: 'from-teal-500 to-cyan-500' },
    { id: 5, name: 'Emma Wilson', avatar: 'EW', activity: 'Study group', color: 'from-green-500 to-emerald-500' },
  ];

  const grades = [
    { course: 'CS401', grade: 92, color: 'bg-green-500/10 text-green-600' },
    { course: 'CS301', grade: 88, color: 'bg-blue-500/10 text-blue-600' },
    { course: 'CS101', grade: 85, color: 'bg-purple-500/10 text-purple-600' },
    { course: 'CS205', grade: 79, color: 'bg-orange-500/10 text-orange-600' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm text-muted-foreground">{dateStr}</span>
            <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">Student</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground">
            {greeting}, {firstName}! 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1">You have 2 assignments due this week. Stay on track!</p>
        </div>
        <div className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border shadow-sm">
          <Flame className="w-5 h-5 text-orange-500" />
          <div>
            <p className="text-sm font-semibold text-foreground">14 day streak</p>
            <p className="text-xs text-muted-foreground">Keep it going!</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Enrolled Courses */}
        <div className="bg-card rounded-3xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground">Active</span>
          </div>
          <p className="text-2xl font-bold text-foreground">4</p>
          <p className="text-xs text-muted-foreground mt-0.5">Enrolled Courses</p>
        </div>

        {/* Attendance */}
        <div className="bg-card rounded-3xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-green-500" />
            </div>
            <span className="text-xs text-green-500 font-medium">On Track</span>
          </div>
          <p className="text-2xl font-bold text-foreground">91%</p>
          <p className="text-xs text-muted-foreground mt-0.5">Attendance Rate</p>
        </div>

        {/* Overall GPA */}
        <div className="bg-card rounded-3xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <span className="text-xs text-accent font-medium">A-</span>
          </div>
          <p className="text-2xl font-bold text-foreground">3.5</p>
          <p className="text-xs text-muted-foreground mt-0.5">Overall GPA</p>
        </div>

        {/* Pending Assignments */}
        <div className="bg-card rounded-3xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <ClipboardList className="w-5 h-5 text-orange-500" />
            </div>
            <span className="text-xs text-orange-500 font-medium">Due Soon</span>
          </div>
          <p className="text-2xl font-bold text-foreground">7</p>
          <p className="text-xs text-muted-foreground mt-0.5">Pending Tasks</p>
        </div>
      </div>

      {/* Course Progress */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground">Course Progress</h2>
          <Link to="/app/courses" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enrolledCourses.map(course => (
            <Link
              key={course.id}
              to={`/app/courses/${course.id}`}
              className="bg-card rounded-3xl p-5 border border-border hover:shadow-lg hover:border-primary/30 transition-all group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-foreground text-sm truncate group-hover:text-primary transition-colors">{course.name}</h3>
                  <p className="text-xs text-muted-foreground">{course.code} · {course.teacher}</p>
                </div>
                <span className="text-sm font-semibold text-foreground">{course.progress}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${course.color} rounded-full transition-all duration-700`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Progress</span>
                <span className={`text-xs font-medium ${course.progress >= 75 ? 'text-green-500' : course.progress >= 50 ? 'text-orange-500' : 'text-red-500'}`}>
                  {course.progress >= 75 ? 'On track' : course.progress >= 50 ? 'Needs focus' : 'Behind'}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Main 3-column grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Upcoming Deadlines */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Upcoming Deadlines</h2>
              <Link to="/app/assignments" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-card rounded-3xl border border-border overflow-hidden">
              {upcomingDeadlines.map((item, i) => (
                <Link
                  key={item.id}
                  to={`/app/assignments/${item.id}`}
                  className={`flex items-center gap-4 p-4 hover:bg-secondary transition-colors group ${i !== upcomingDeadlines.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    item.status === 'urgent' ? 'bg-red-500/10' :
                    item.status === 'in-progress' ? 'bg-accent/10' :
                    'bg-primary/10'
                  }`}>
                    {item.status === 'urgent' ? (
                      <AlertCircle className="w-5 h-5 text-red-500" />
                    ) : item.status === 'in-progress' ? (
                      <Clock className="w-5 h-5 text-accent" />
                    ) : (
                      <ClipboardList className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-foreground text-sm group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-xs text-muted-foreground">{item.course}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      item.daysLeft <= 2 ? 'bg-red-500/10 text-red-500' :
                      item.daysLeft <= 5 ? 'bg-orange-500/10 text-orange-500' :
                      'bg-primary/10 text-primary'
                    }`}>
                      {item.daysLeft === 1 ? 'Tomorrow' : `${item.daysLeft}d left`}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h2>
            <div className="bg-card rounded-3xl border border-border overflow-hidden">
              {recentActivity.map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 p-4 ${i !== recentActivity.length - 1 ? 'border-b border-border' : ''}`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                      <Icon className={`w-5 h-5 ${item.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground font-medium">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.course}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{item.time}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Attendance + Grade Overview */}
          <div className="bg-card rounded-3xl border border-border p-5">
            <h2 className="text-base font-semibold text-foreground mb-4">Academic Overview</h2>
            <div className="flex items-center justify-center mb-4">
              <AttendanceRing pct={91} />
            </div>
            <div className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">Grade by Course</h3>
              {grades.map(g => (
                <GradeBar key={g.course} {...g} />
              ))}
            </div>
          </div>

          {/* Online Classmates */}
          <div className="bg-card rounded-3xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse" />
                Online Now
              </h2>
              <span className="text-xs text-muted-foreground">{onlineClassmates.length} online</span>
            </div>
            <div className="space-y-3">
              {onlineClassmates.map(c => (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="relative flex-shrink-0">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${c.color} flex items-center justify-center text-white text-xs font-semibold`}>
                      {c.avatar}
                    </div>
                    <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-card" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{c.activity}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/app/groups"
              className="w-full mt-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors flex items-center justify-center gap-2"
            >
              <Users className="w-4 h-4" />
              View All Members
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
