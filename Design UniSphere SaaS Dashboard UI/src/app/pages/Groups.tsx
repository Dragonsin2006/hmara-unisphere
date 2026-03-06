import { Users, Plus, UserPlus, MessageCircle, Calendar, BookOpen } from 'lucide-react';
import { Link } from 'react-router';

export function Groups() {
  const groups = [
    { 
      id: 1, 
      name: 'CS101 Study Group A', 
      course: 'CS101', 
      members: 5, 
      description: 'Weekly study sessions for CS101 assignments',
      color: 'from-blue-500 to-cyan-500',
      nextMeeting: '2026-03-04 at 2:00 PM'
    },
    { 
      id: 2, 
      name: 'Web Dev Project Team', 
      course: 'CS301', 
      members: 4, 
      description: 'Collaborative project for building a web application',
      color: 'from-purple-500 to-pink-500',
      nextMeeting: '2026-03-05 at 4:00 PM'
    },
    { 
      id: 3, 
      name: 'Data Structures Discussion', 
      course: 'CS201', 
      members: 6, 
      description: 'Deep dive into algorithms and problem solving',
      color: 'from-green-500 to-emerald-500',
      nextMeeting: '2026-03-06 at 3:00 PM'
    },
    { 
      id: 4, 
      name: 'Database Design Group', 
      course: 'CS205', 
      members: 3, 
      description: 'Working on database normalization and design patterns',
      color: 'from-orange-500 to-red-500',
      nextMeeting: '2026-03-08 at 1:00 PM'
    },
  ];

  const suggestedGroups = [
    { id: 5, name: 'Machine Learning Study Circle', course: 'CS401', members: 8, color: 'from-indigo-500 to-purple-500' },
    { id: 6, name: 'Mobile Dev Workshop', course: 'CS302', members: 7, color: 'from-teal-500 to-green-500' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Groups</h1>
          <p className="text-muted-foreground">Collaborate with classmates on projects and study sessions</p>
        </div>
        <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white flex items-center gap-2 hover:shadow-lg transition-all">
          <Plus className="w-5 h-5" />
          Create Group
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">My Groups</span>
            <Users className="w-5 h-5 text-primary" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">{groups.length}</h3>
        </div>
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Members</span>
            <UserPlus className="w-5 h-5 text-accent" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">
            {groups.reduce((acc, group) => acc + group.members, 0)}
          </h3>
        </div>
        <div className="bg-card rounded-2xl p-6 border border-border">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Meetings This Week</span>
            <Calendar className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-foreground">3</h3>
        </div>
      </div>

      {/* My Groups */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">My Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {groups.map((group) => (
            <div
              key={group.id}
              className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all"
            >
              <div className={`h-24 bg-gradient-to-br ${group.color} p-6 flex items-center justify-between`}>
                <div>
                  <span className="text-white/90 text-sm">{group.course}</span>
                  <h3 className="text-white font-semibold text-lg">{group.name}</h3>
                </div>
                <div className="w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="p-6">
                <p className="text-muted-foreground text-sm mb-4">{group.description}</p>
                
                <div className="flex items-center justify-between mb-4 text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    {group.members} members
                  </span>
                  <span className="text-muted-foreground">{group.course}</span>
                </div>

                <div className="p-3 rounded-lg bg-secondary mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span className="text-foreground">Next: {group.nextMeeting}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Link
                    to={`/chat?group=${group.id}`}
                    className="flex-1 py-2 rounded-lg bg-primary text-white text-center hover:bg-primary/90 transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Chat
                  </Link>
                  <button className="flex-1 py-2 rounded-lg border border-border text-foreground hover:bg-secondary transition-colors text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Suggested Groups */}
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-4">Suggested Groups</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {suggestedGroups.map((group) => (
            <div
              key={group.id}
              className="bg-card rounded-2xl border border-border p-6 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${group.color} flex items-center justify-center`}>
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{group.name}</h3>
                    <p className="text-sm text-muted-foreground">{group.course}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {group.members} members
                </span>
                <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors text-sm flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  Join
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
