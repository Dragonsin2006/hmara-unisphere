import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { BookOpen, Users, Calendar, FileText, MessageSquare, FolderOpen, Bell, Clock } from 'lucide-react';

export function CourseDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('announcements');

  const course = {
    id: 1,
    name: 'Introduction to Computer Science',
    code: 'CS101',
    teacher: 'Dr. Sarah Johnson',
    students: 120,
    description: 'An introductory course covering fundamental concepts in computer science including programming, algorithms, data structures, and computational thinking.',
    color: 'from-blue-500 to-cyan-500',
  };

  const announcements = [
    { id: 1, title: 'Midterm Exam Schedule', content: 'The midterm exam will be held on March 15, 2026. Please review chapters 1-5.', date: '2026-03-01', author: 'Dr. Sarah Johnson' },
    { id: 2, title: 'New Lab Materials Available', content: 'Lab 5 materials have been uploaded to the materials section. Please complete before next class.', date: '2026-02-28', author: 'Dr. Sarah Johnson' },
    { id: 3, title: 'Guest Lecture Next Week', content: 'We will have a special guest lecturer from Google discussing career opportunities in tech.', date: '2026-02-25', author: 'Dr. Sarah Johnson' },
  ];

  const assignments = [
    { id: 1, title: 'Lab Report 3', dueDate: '2026-03-05', status: 'pending', points: 100 },
    { id: 2, title: 'Programming Assignment 2', dueDate: '2026-03-08', status: 'submitted', points: 150 },
    { id: 3, title: 'Quiz 3', dueDate: '2026-03-10', status: 'graded', points: 50, grade: 45 },
  ];

  const materials = [
    { id: 1, title: 'Week 1: Introduction to Programming', type: 'PDF', size: '2.5 MB' },
    { id: 2, title: 'Week 2: Variables and Data Types', type: 'PDF', size: '3.1 MB' },
    { id: 3, title: 'Week 3: Control Flow', type: 'PDF', size: '2.8 MB' },
    { id: 4, title: 'Lecture Recording - Week 4', type: 'Video', size: '450 MB' },
  ];

  const participants = [
    { id: 1, name: 'Alice Cooper', role: 'Student', avatar: 'AC', status: 'online' },
    { id: 2, name: 'Bob Martin', role: 'Student', avatar: 'BM', status: 'online' },
    { id: 3, name: 'Carol White', role: 'Student', avatar: 'CW', status: 'offline' },
    { id: 4, name: 'David Lee', role: 'TA', avatar: 'DL', status: 'online' },
  ];

  const tabs = [
    { id: 'announcements', label: 'Announcements', icon: Bell },
    { id: 'assignments', label: 'Assignments', icon: FileText },
    { id: 'materials', label: 'Materials', icon: FolderOpen },
    { id: 'discussion', label: 'Discussion', icon: MessageSquare },
    { id: 'participants', label: 'Participants', icon: Users },
  ];

  return (
    <div className="space-y-6">
      {/* Course Header */}
      <div className={`rounded-2xl p-8 bg-gradient-to-br ${course.color} text-white`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <BookOpen className="w-8 h-8" />
              </div>
              <div>
                <span className="text-white/90 text-sm">{course.code}</span>
                <h1 className="text-3xl font-bold">{course.name}</h1>
              </div>
            </div>
            <p className="text-white/90 mb-4 max-w-3xl">{course.description}</p>
            <div className="flex items-center gap-6 text-sm">
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                {course.teacher}
              </span>
              <span className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                {course.students} students
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Spring 2026
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Sidebar - Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl border border-border p-4 sticky top-24">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-foreground hover:bg-secondary'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Center Content */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === 'announcements' && (
            <div className="space-y-4">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="bg-card rounded-2xl border border-border p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Bell className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">{announcement.title}</h3>
                      <p className="text-muted-foreground text-sm mb-3">{announcement.content}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>{announcement.author}</span>
                        <span>•</span>
                        <span>{announcement.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'assignments' && (
            <div className="space-y-4">
              {assignments.map((assignment) => (
                <Link
                  key={assignment.id}
                  to={`/assignments/${assignment.id}`}
                  className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all block"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-foreground">{assignment.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      assignment.status === 'pending' ? 'bg-orange-500/10 text-orange-500' :
                      assignment.status === 'submitted' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-green-500/10 text-green-500'
                    }`}>
                      {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Due {assignment.dueDate}
                    </span>
                    <span>•</span>
                    <span>{assignment.points} points</span>
                    {assignment.grade !== undefined && (
                      <>
                        <span>•</span>
                        <span className="text-green-500">Grade: {assignment.grade}/{assignment.points}</span>
                      </>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-4">
              {materials.map((material) => (
                <div
                  key={material.id}
                  className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FolderOpen className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{material.title}</h3>
                        <p className="text-sm text-muted-foreground">{material.type} • {material.size}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors text-sm">
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'discussion' && (
            <div className="bg-card rounded-2xl border border-border p-8 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Discussion Forum</h3>
              <p className="text-muted-foreground mb-4">Start conversations with your classmates and instructors</p>
              <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white hover:shadow-lg transition-all">
                Start New Discussion
              </button>
            </div>
          )}

          {activeTab === 'participants' && (
            <div className="space-y-4">
              {participants.map((participant) => (
                <div key={participant.id} className="bg-card rounded-2xl border border-border p-6 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-medium">
                        {participant.avatar}
                      </div>
                      {participant.status === 'online' && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{participant.name}</h3>
                      <p className="text-sm text-muted-foreground">{participant.role}</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-secondary transition-colors">
                    Message
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar - Online Students */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
            <h3 className="font-semibold text-foreground mb-4">Online Now</h3>
            <div className="space-y-3">
              {participants.filter(p => p.status === 'online').map((participant) => (
                <div key={participant.id} className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-sm font-medium">
                      {participant.avatar}
                    </div>
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card"></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">{participant.name}</p>
                    <p className="text-xs text-muted-foreground">{participant.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
