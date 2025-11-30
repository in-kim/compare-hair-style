import Link from 'next/link';
import { ArrowRight, Sparkles, Zap, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-background selection:bg-artlist-accent-start/30">

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-artlist-black/50 to-artlist-black" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className="text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center space-x-2 bg-artlist-gray/50 border border-white/10 text-artlist-text-heading px-4 py-2 rounded-full text-sm font-medium animate-fade-in-up backdrop-blur-sm">
              <Sparkles size={16} className="text-purple-400" />
              <span>Powered by Nano Banana AI</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-artlist-text-heading animate-fade-in-up delay-100">
              Try any hairstyle <br />
              <span className="text-gradient">
                in seconds.
              </span>
            </h1>

            <p className="text-xl text-artlist-text-body max-w-2xl mx-auto animate-fade-in-up delay-200">
              Upload your photo, choose a style, and let our AI do the magic.
              Experience the most realistic hair swap technology available today.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
              <Link
                href="/process"
                className="group w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-artlist-accent-start to-artlist-accent-end text-white px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/25"
              >
                <span>Start Styling</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a
                href="#features"
                className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold text-artlist-text-body hover:text-white hover:bg-white/5 transition-colors border border-transparent hover:border-white/10"
              >
                Learn more
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div id="features" className="py-24 bg-artlist-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard
              icon={<Zap className="w-8 h-8 text-yellow-500" />}
              title="Lightning Fast"
              description="Get your results in seconds using our optimized AI pipeline."
            />
            <FeatureCard
              icon={<Sparkles className="w-8 h-8 text-purple-500" />}
              title="Hyper Realistic"
              description="Nano Banana model ensures natural blending and lighting."
            />
            <FeatureCard
              icon={<ShieldCheck className="w-8 h-8 text-green-500" />}
              title="Privacy First"
              description="Your photos are processed securely and deleted automatically."
            />
          </div>
        </div>
      </div>

    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="glass-card p-8 rounded-2xl hover:bg-white/5 transition-colors">
      <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit border border-white/10">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-artlist-text-body">{description}</p>
    </div>
  );
}
