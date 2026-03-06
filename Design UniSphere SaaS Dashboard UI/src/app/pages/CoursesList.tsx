import { BookOpen, Users, Search, Filter, Plus } from 'lucide-react';
import { Link } from 'react-router';
import { useState } from 'react';

export function CoursesList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const courses = [
    { id: 1, name: 'Introduction to Computer Science', code: 'CS101', teacher: 'Dr. Sarah Johnson', students: 120, category: 'Computer Science', color: 'from-blue-500 to-cyan-500', progress: 45 },
    { id: 2, name: 'Data Structures & Algorithms', code: 'CS201', teacher: 'Prof. Michael Chen', students: 85, category: 'Computer Science', color: 'from-purple-500 to-pink-500', progress: 60 },
    { id: 3, name: 'Web Development', code: 'CS301', teacher: 'Dr. Emily Davis', students: 95, category: 'Computer Science', color: 'from-green-500 to-emerald-500', progress: 30 },
    { id: 4, name: 'Database Systems', code: 'CS205', teacher: 'Prof. James Wilson', students: 78, category: 'Computer Science', color: 'from-orange-500 to-red-500', progress: 55 },
    { id: 5, name: 'Machine Learning', code: 'CS401', teacher: 'Dr. Lisa Anderson', students: 65, category: 'Artificial Intelligence', color: 'from-indigo-500 to-purple-500', progress: 20 },
    { id: 6, name: 'Mobile App Development', code: 'CS302', teacher: 'Prof. Robert Brown', students: 88, category: 'Computer Science', color: 'from-teal-500 to-green-500', progress: 40 },
  ];

  const categories = ['all', 'Computer Science', 'Artificial Intelligence', 'Data Science'];

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">My Courses</h1>
          <p className="text-muted-foreground">Manage and explore your enrolled courses</p>
        </div>
        <Link
          to="/courses/new"
          className="px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white flex items-center gap-2 hover:shadow-lg transition-all"
        >
          <Plus className="w-5 h-5" />
          Add Course
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search courses by name or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-lg bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="h-12 px-4 rounded-lg bg-card border border-border text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
          <button className="h-12 px-4 rounded-lg bg-card border border-border text-foreground hover:bg-secondary transition-colors flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <Link
            key={course.id}
            to={`/courses/${course.id}`}
            className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-all group"
          >
            {/* Course Header */}
            <div className={`h-32 bg-gradient-to-br ${course.color} p-6 flex items-start justify-between`}>
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">{course.code}</h3>
                <p className="text-white/90 text-sm">{course.category}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Course Content */}
            <div className="p-6">
              <h3 className="font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {course.name}
              </h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Instructor</span>
                  <span className="text-foreground font-medium">{course.teacher}</span>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Students</span>
                  <span className="flex items-center gap-1 text-foreground font-medium">
                    <Users className="w-4 h-4" />
                    {course.students}
                  </span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="text-foreground font-medium">{course.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${course.color}`}
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-foreground mb-2">No courses found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
