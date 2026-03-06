import { useParams } from 'react-router';
import { Calendar, Clock, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';

export function AssignmentDetail() {
  const { id } = useParams();

  const assignment = {
    id: 1,
    title: 'Lab Report 3: Data Analysis',
    course: 'CS101 - Introduction to Computer Science',
    dueDate: '2026-03-05',
    dueTime: '11:59 PM',
    points: 100,
    status: 'pending',
    description: `In this lab, you will analyze a dataset and create visualizations to demonstrate your understanding of data processing concepts.
    
Requirements:
- Load and clean the provided dataset
- Perform statistical analysis
- Create at least 3 meaningful visualizations
- Write a summary report (2-3 pages)
- Submit both code and PDF report

Submission Guidelines:
- All code should be well-commented
- Include a README file explaining how to run your code
- Use proper naming conventions
- Cite any external resources used`,
    attachments: [
      { id: 1, name: 'dataset.csv', size: '2.5 MB', type: 'CSV' },
      { id: 2, name: 'instructions.pdf', size: '850 KB', type: 'PDF' },
    ],
    rubric: [
      { criteria: 'Code Quality', points: 30, description: 'Well-structured, commented code' },
      { criteria: 'Data Analysis', points: 30, description: 'Correct statistical analysis' },
      { criteria: 'Visualizations', points: 25, description: 'Clear, meaningful charts' },
      { criteria: 'Report', points: 15, description: 'Well-written summary' },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card rounded-2xl p-8 border border-border">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-foreground mb-2">{assignment.title}</h1>
            <p className="text-muted-foreground">{assignment.course}</p>
          </div>
          <span className="px-4 py-2 rounded-full text-sm bg-orange-500/10 text-orange-500 font-medium">
            {assignment.status.charAt(0).toUpperCase() + assignment.status.slice(1)}
          </span>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Date</p>
              <p className="font-semibold text-foreground">{assignment.dueDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
              <Clock className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Due Time</p>
              <p className="font-semibold text-foreground">{assignment.dueTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-green-500/10 flex items-center justify-center">
              <FileText className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Points</p>
              <p className="font-semibold text-foreground">{assignment.points} points</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Description</h2>
            <div className="text-foreground whitespace-pre-line leading-relaxed">
              {assignment.description}
            </div>
          </div>

          {/* Attachments */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Attachments</h2>
            <div className="space-y-3">
              {assignment.attachments.map((attachment) => (
                <div
                  key={attachment.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{attachment.name}</p>
                      <p className="text-sm text-muted-foreground">{attachment.type} • {attachment.size}</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors text-sm">
                    Download
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Submission */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h2 className="text-xl font-semibold text-foreground mb-4">Your Submission</h2>
            
            {assignment.status === 'pending' ? (
              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-foreground font-medium mb-2">Click to upload or drag and drop</p>
                  <p className="text-sm text-muted-foreground">PDF, DOC, ZIP (max 50MB)</p>
                </div>
                <button className="w-full py-3 rounded-lg bg-gradient-to-r from-primary to-accent text-white font-medium hover:shadow-lg transition-all">
                  Submit Assignment
                </button>
              </div>
            ) : assignment.status === 'submitted' ? (
              <div className="flex items-center gap-3 p-4 rounded-lg bg-blue-500/10">
                <CheckCircle className="w-6 h-6 text-blue-500" />
                <div>
                  <p className="font-medium text-foreground">Submission received</p>
                  <p className="text-sm text-muted-foreground">Submitted on March 3, 2026 at 10:30 AM</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-green-500/10">
                  <CheckCircle className="w-6 h-6 text-green-500" />
                  <div>
                    <p className="font-medium text-foreground">Graded</p>
                    <p className="text-sm text-muted-foreground">Score: 95/100</p>
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-secondary">
                  <p className="font-medium text-foreground mb-2">Feedback from instructor:</p>
                  <p className="text-sm text-muted-foreground">
                    Excellent work! Your analysis was thorough and the visualizations were very clear. 
                    Minor deduction for missing one citation in the bibliography.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Rubric */}
        <div>
          <div className="bg-card rounded-2xl p-6 border border-border sticky top-24">
            <h2 className="text-xl font-semibold text-foreground mb-4">Grading Rubric</h2>
            <div className="space-y-4">
              {assignment.rubric.map((item) => (
                <div key={item.criteria} className="pb-4 border-b border-border last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-foreground">{item.criteria}</h3>
                    <span className="text-sm font-semibold text-primary">{item.points} pts</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-bold text-primary">{assignment.points} pts</span>
                </div>
              </div>
            </div>

            {/* Warning */}
            <div className="mt-6 p-4 rounded-lg bg-orange-500/10 flex gap-3">
              <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-orange-500 mb-1">Due Soon</p>
                <p className="text-xs text-muted-foreground">
                  This assignment is due in 3 days. Make sure to submit before the deadline.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
