import { Link } from 'react-router';

export function Welcome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-8 shadow-2xl">
          <span className="text-white font-bold text-5xl">U</span>
        </div>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">UniSphere</h1>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Smart University Collaboration Platform
        </p>
        <p className="text-lg text-white/80 mb-12 max-w-xl mx-auto">
          Combining the best of Google Classroom, Discord, and University Portals into one seamless experience.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/login"
            className="px-8 py-4 rounded-lg bg-white text-primary font-semibold hover:bg-white/90 transition-all shadow-lg"
          >
            Sign In
          </Link>
          <Link
            to="/signup"
            className="px-8 py-4 rounded-lg bg-white/20 backdrop-blur-sm text-white font-semibold hover:bg-white/30 transition-all border-2 border-white/30"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
