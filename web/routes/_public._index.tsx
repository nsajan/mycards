import { useNavigate } from "react-router";
import { ArrowRight, Sparkles, Zap, Palette, Shield } from "lucide-react";

export default function () {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 flex flex-col relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-30 backdrop-blur-xl bg-slate-950/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-8 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-light text-white tracking-wide">MyCards</h1>
            <button
              onClick={() => navigate('/sign-in')}
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/30 text-white font-light backdrop-blur-sm"
            >
              Sign In
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center relative z-10 px-6 py-20 pt-24">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          {/* Main Heading */}
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-extralight text-white leading-tight">
              Organize Your
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent font-light">
                Thoughts Beautifully
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/70 font-light max-w-3xl mx-auto leading-relaxed">
              MyCards is your digital canvas for capturing ideas, organizing notes, and unleashing creativity.
              Experience the perfect blend of simplicity and elegance in note-taking.
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-8">
            <button
              onClick={() => navigate('/sign-in')}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium text-lg shadow-2xl hover:shadow-3xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Try Now - It's Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>

          {/* Feature Preview Cards */}
          <div className="pt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="group p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-lg hover:-translate-y-2 hover:scale-[1.02] transform-gpu">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Intuitive Design</h3>
              <p className="text-white/60 font-light">Clean, modern interface that adapts to your workflow</p>
            </div>

            <div className="group p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-lg hover:-translate-y-2 hover:scale-[1.02] transform-gpu">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Zap className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Lightning Fast</h3>
              <p className="text-white/60 font-light">Instant note creation and seamless drag-and-drop organization</p>
            </div>

            <div className="group p-6 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-lg hover:-translate-y-2 hover:scale-[1.02] transform-gpu">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-6 h-6 text-indigo-400" />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Secure & Private</h3>
              <p className="text-white/60 font-light">Your thoughts stay private with enterprise-grade security</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light text-white mb-4">
              Why Choose MyCards?
            </h2>
            <p className="text-xl text-white/70 font-light max-w-2xl mx-auto">
              Experience note-taking reimagined with cutting-edge design and powerful features
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] backdrop-blur-lg">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Palette className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2">Beautiful Interface</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      Enjoy a stunning glassmorphism design with smooth animations and elegant typography.
                      Every interaction feels premium and responsive.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] backdrop-blur-lg">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2">Powerful Features</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      Drag-and-drop organization, instant editing, keyboard shortcuts, and seamless
                      synchronization across all your devices.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] backdrop-blur-lg">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-indigo-500/20 to-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2">Privacy First</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      Your notes are encrypted and stored securely. We never share your data with third parties,
                      ensuring your thoughts remain completely private.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.01] backdrop-blur-lg">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white mb-2">Always Evolving</h3>
                    <p className="text-white/60 font-light leading-relaxed">
                      Regular updates with new features and improvements based on user feedback.
                      Join a community of productive thinkers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-light text-white">
              Ready to Transform Your Note-Taking?
            </h2>
            <p className="text-xl text-white/70 font-light max-w-2xl mx-auto">
              Join thousands of users who have discovered a better way to organize their thoughts
            </p>
          </div>

          <button
            onClick={() => navigate('/sign-in')}
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium text-xl shadow-2xl hover:shadow-3xl hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Get Started Free
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <p className="text-white/50 font-light">
            No credit card required • Free forever
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 backdrop-blur-sm bg-white/5">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center">
            <p className="text-white/50 font-light">
              © 2025 MyCards. Crafted with ❤️ for productivity enthusiasts.
            </p>
          </div>
        </div>
      </footer>


    </div>
  );
}
