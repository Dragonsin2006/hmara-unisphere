import {
  BookOpen, Users, FileCheck, TrendingUp, Plus, Bell,
  ChevronRight, Clock, Star, BarChart2, MessageSquare,
  CheckCircle2, AlertCircle, Pencil,
} from 'lucide-react';
import { Link } from 'react-router';
import { useUser } from '../contexts/UserContext';

// ─── Mini bar chart for course activity ──────────────────────────────────────
function MiniBar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div className="h-2 bg-secondary rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${(value / max) * 100}%`, transition: 'width 0.8s ease' }}
      />
    </div>
  );
}

export function TeacherDashboard() {
  const { user } = useUser();
  const firstName = user.name.split(' ')[0];
  const now = new Date();
  const greeting = now.getHours() < 12 ? 'Good morning' : now.getHours() < 17 ? 'Good afternoon' : 'Good evening';
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  const managedCourses = [
    {
      id: 1, name: 'Intro to Computer Science', code: 'CS101',
      students: 120, assignments: 8, avgScore: 85, completion: 72,
      color: 'from-blue-500 to-cyan-500', pending: 5,
    },
    {
      id: 2, name: 'Advanced Programming', code: 'CS301',
      students: 75, assignments: 12, avgScore: 88, completion: 80,
      color: 'from-purple-500 to-pink-500', pending: 8,
    },
    {
      id: 3, name: 'Software Engineering', code: 'CS401',
      students: 60, assignments: 10, avgScore: 91, completion: 85,
      color: 'from-green-500 to-emerald-500', pending: 2,
    },
  ];

  const gradingQueue = [
    { id: 1, student: 'Alice Cooper', assignment: 'Lab Report 3', course: 'CS101', submitted: '5m ago', priority: 'high', avatar: 'AC', color: 'from-pink-500 to-rose-500' },
    { id: 2, student: 'Bob Martin', assignment: 'Project Milestone 2', course: 'CS301', submitted: '15m ago', priority: 'high', avatar: 'BM', color: 'from-blue-500 to-indigo-500' },
    { id: 3, student: 'Carol White', assignment: 'Algorithm Analysis', course: 'CS401', submitted: '1h ago', priority: 'medium', avatar: 'CW', color: 'from-purple-500 to-violet-500' },
    { id: 4, student: 'David Lee', assignment: 'Code Review', course: 'CS301', submitted: '2h ago', priority: 'medium', avatar: 'DL', color: 'from-teal-500 to-cyan-500' },
    { id: 5, student: 'Emma Wilson', assignment: 'DB Schema Design', course: 'CS101', submitted: '3h ago', priority: 'low', avatar: 'EW', color: 'from-green-500 to-emerald-500' },
  ];

  const officeHours = [
    { day: 'Monday', time: '2:00 – 4:00 PM', location: 'Room 204', booked: 3, capacity: 5 },
    { day: 'Wednesday', time: '10:00 AM – 12:00 PM', location: 'Room 204', booked: 1, capacity: 5 },
    { day: 'Friday', time: '3:00 – 5:00 PM', location: 'Online (Zoom)', booked: 5, capacity: 5 },
  ];

  const announcements = [
    { id: 1, course: 'CS101', title: 'Midterm next Friday', sent: '2h ago' },
    { id: 2, course: 'CS301', title: 'Project submission extended', sent: '1d ago' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm text-muted-foreground">{dateStr}</span>
            <span className="px-2 py-0.5 rounded-full bg-accent/10 text-accent text-xs font-medium">Instructor</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground">{greeting}, Prof. {firstName}!</h1>
          <p className="text-muted-foreground text-sm mt-1">You have 15 submissions waiting to be graded across 3 courses.</p>
        </div>
        {/* Quick Actions */}
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            to="/app/courses"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white flex items-center gap-2 hover:shadow-lg transition-all text-sm font-medium active:scale-95"
          >
            <Plus className="w-4 h-4" />
            Create Course
          </Link>
          <button className="px-4 py-2.5 rounded-xl bg-secondary text-foreground border border-border flex items-center gap-2 hover:bg-secondary/80 transition-all text-sm font-medium active:scale-95">
            <Bell className="w-4 h-4 text-accent" />
            Announce
          </button>
          <button className="px-4 py-2.5 rounded-xl bg-secondary text-foreground border border-border flex items-center gap-2 hover:bg-secondary/80 transition-all text-sm font-medium active:scale-95">
            <MessageSquare className="w-4 h-4 text-primary" />
            Message
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs text-muted-foreground">Active</span>
          </div>
          <p className="text-2xl font-bold text-foreground">3</p>
          <p className="text-xs text-muted-foreground mt-0.5">Active Courses</p>
        </div>

        <div className="bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <span className="text-xs text-green-500 font-medium">+8 new</span>
          </div>
          <p className="text-2xl font-bold text-foreground">255</p>
          <p className="text-xs text-muted-foreground mt-0.5">Total Students</p>
        </div>

        <div className="bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-orange-500" />
            </div>
            <span className="text-xs text-orange-500 font-medium">Action needed</span>
          </div>
          <p className="text-2xl font-bold text-foreground">15</p>
          <p className="text-xs text-muted-foreground mt-0.5">Pending Reviews</p>
        </div>

        <div className="bg-card rounded-xl p-5 border border-border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <span className="text-xs text-green-500 font-medium flex items-center gap-1">
              <Star className="w-3 h-3" /> Excellent
            </span>
          </div>
          <p className="text-2xl font-bold text-foreground">88%</p>
          <p className="text-xs text-muted-foreground mt-0.5">Avg Class Score</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Managed Courses */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Your Courses</h2>
              <Link to="/app/courses" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {managedCourses.map(course => (
                <div
                  key={course.id}
                  className="bg-card rounded-xl p-5 border border-border hover:shadow-lg hover:border-primary/20 transition-all"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center flex-shrink-0`}>
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-sm">{course.name}</h3>
                        <p className="text-xs text-muted-foreground">{course.code}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {course.pending > 0 && (
                        <span className="px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-500 text-xs font-medium">
                          {course.pending} to grade
                        </span>
                      )}
                      <Link
                        to={`/app/courses/${course.id}`}
                        className="px-3 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all text-xs font-medium"
                      >
                        Manage
                      </Link>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="text-center p-2.5 rounded-lg bg-secondary">
                      <p className="text-base font-bold text-foreground">{course.students}</p>
                      <p className="text-xs text-muted-foreground">Students</p>
                    </div>
                    <div className="text-center p-2.5 rounded-lg bg-secondary">
                      <p className="text-base font-bold text-foreground">{course.avgScore}%</p>
                      <p className="text-xs text-muted-foreground">Avg Score</p>
                    </div>
                    <div className="text-center p-2.5 rounded-lg bg-secondary">
                      <p className="text-base font-bold text-foreground">{course.assignments}</p>
                      <p className="text-xs text-muted-foreground">Assignments</p>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                      <span>Course Completion</span>
                      <span>{course.completion}%</span>
                    </div>
                    <MiniBar value={course.completion} max={100} color={`bg-gradient-to-r ${course.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Grading Queue */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">Grading Queue</h2>
              <Link to="/app/assignments" className="text-sm text-primary hover:text-primary/80 flex items-center gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              {gradingQueue.map((item, i) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 p-4 hover:bg-secondary transition-colors ${i !== gradingQueue.length - 1 ? 'border-b border-border' : ''}`}
                >
                  <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-xs font-semibold flex-shrink-0`}>
                    {item.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{item.student}</p>
                    <p className="text-xs text-muted-foreground">{item.assignment} · <span className="text-primary">{item.course}</span></p>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      {item.submitted}
                    </div>
                    <span className={`w-2 h-2 rounded-full ${item.priority === 'high' ? 'bg-red-500' :
                        item.priority === 'medium' ? 'bg-orange-500' :
                          'bg-green-500'
                      }`} title={`${item.priority} priority`} />
                    <button className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-all">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Office Hours */}
          <div className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Office Hours
              </h2>
              <button className="text-xs text-primary hover:text-primary/80 transition-colors">Edit</button>
            </div>
            <div className="space-y-3">
              {officeHours.map(oh => (
                <div key={oh.day} className="p-3 rounded-xl bg-secondary">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-foreground">{oh.day}</span>
                    <span className={`text-xs font-medium ${oh.booked >= oh.capacity ? 'text-red-500' : 'text-green-500'}`}>
                      {oh.booked}/{oh.capacity} booked
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{oh.time}</p>
                  <p className="text-xs text-muted-foreground">{oh.location}</p>
                  <div className="mt-2 h-1.5 bg-background rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${oh.booked >= oh.capacity ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${(oh.booked / oh.capacity) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Announcements */}
          <div className="bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
                <Bell className="w-4 h-4 text-accent" />
                Announcements
              </h2>
              <button className="text-xs text-primary hover:text-primary/80 transition-colors">+ New</button>
            </div>
            <div className="space-y-3">
              {announcements.map(a => (
                <div key={a.id} className="p-3 rounded-xl bg-secondary flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-1.5 py-0.5 rounded text-xs bg-primary/10 text-primary font-medium mb-1">{a.course}</span>
                    <p className="text-sm text-foreground line-clamp-2">{a.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{a.sent}</p>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 rounded-xl border border-dashed border-border text-xs text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-secondary/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-3 h-3" />
                Post New Announcement
              </button>
            </div>
          </div>

          {/* Course Performance */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h2 className="text-base font-semibold text-foreground mb-4 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-primary" />
              Performance
            </h2>
            <div className="space-y-4">
              {managedCourses.map(c => (
                <div key={c.code}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-xs font-medium text-foreground">{c.code}</span>
                    <span className="text-xs text-muted-foreground">{c.avgScore}%</span>
                  </div>
                  <MiniBar value={c.avgScore} max={100} color="bg-gradient-to-r from-primary to-accent" />
                </div>
              ))}
            </div>
            <Link
              to="/app/analytics"
              className="mt-4 flex items-center justify-center gap-2 text-xs text-primary hover:text-primary/80 transition-colors"
            >
              <AlertCircle className="w-3 h-3" />
              View Full Analytics
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
