// //app/page.js
// import Link from "next/link";
// import { currentUser } from "@clerk/nextjs/server";
// import { redirect } from "next/navigation";
// import Button from "@/components/ui/Button";

// export default async function Home() {
//   const user = await currentUser();

//   // If user is logged in, redirect to dashboard
//   if (user) {
//     redirect('/dashboard');
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//       {/* Hero Section */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
//         <div className="text-center">
//           <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
//             🎯 AI Mock Interview Platform
//           </h1>
//           <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-3xl mx-auto">
//             Practice interviews with AI-powered feedback, improve your skills, and land your dream job
//           </p>
//           <div className="flex gap-4 justify-center">
//             <Link href="/sign-up">
//               <Button variant="primary" size="lg">
//                 Get Started Free
//               </Button>
//             </Link>
//             <Link href="/sign-in">
//               <Button variant="outline" size="lg">
//                 Sign In
//               </Button>
//             </Link>
//           </div>
//         </div>

//         {/* Features */}
//         <div className="mt-24 grid md:grid-cols-3 gap-8">
//           <div className="bg-white rounded-xl p-8 shadow-lg">
//             <div className="text-4xl mb-4">💻</div>
//             <h3 className="text-xl font-bold mb-2">Technical Interviews</h3>
//             <p className="text-gray-600">
//               Practice coding, algorithms, system design, and language-specific questions
//             </p>
//           </div>

//           <div className="bg-white rounded-xl p-8 shadow-lg">
//             <div className="text-4xl mb-4">🎯</div>
//             <h3 className="text-xl font-bold mb-2">Behavioral Questions</h3>
//             <p className="text-gray-600">
//               Master STAR method responses and improve communication skills
//             </p>
//           </div>

//           <div className="bg-white rounded-xl p-8 shadow-lg">
//             <div className="text-4xl mb-4">📊</div>
//             <h3 className="text-xl font-bold mb-2">Real-time Feedback</h3>
//             <p className="text-gray-600">
//               Get instant AI-powered evaluation with actionable insights
//             </p>
//           </div>

//           <div className="bg-white rounded-xl p-8 shadow-lg">
//             <div className="text-4xl mb-4">🔄</div>
//             <h3 className="text-xl font-bold mb-2">Adaptive Difficulty</h3>
//             <p className="text-gray-600">
//               Questions adjust based on your performance and skill level
//             </p>
//           </div>

//           <div className="bg-white rounded-xl p-8 shadow-lg">
//             <div className="text-4xl mb-4">📈</div>
//             <h3 className="text-xl font-bold mb-2">Progress Tracking</h3>
//             <p className="text-gray-600">
//               Monitor improvement over time with detailed analytics
//             </p>
//           </div>

//           <div className="bg-white rounded-xl p-8 shadow-lg">
//             <div className="text-4xl mb-4">🎤</div>
//             <h3 className="text-xl font-bold mb-2">Voice & Text Support</h3>
//             <p className="text-gray-600">
//               Answer via text or voice for realistic interview practice
//             </p>
//           </div>
//         </div>

//         {/* CTA Section */}
//         <div className="mt-24 bg-blue-600 rounded-2xl p-12 text-center text-white shadow-xl">
//           <h2 className="text-3xl font-bold mb-4">
//             Ready to ace your next interview?
//           </h2>
//           <p className="text-xl mb-8 opacity-90">
//             Join thousands of candidates improving their interview skills with AI
//           </p>
//           <Link href="/sign-up">
//             <Button variant="secondary" size="lg">
//               Start Practicing Now
//             </Button>
//           </Link>
//         </div>
//       </div>

//       {/* Footer */}
//       <footer className="bg-gray-900 text-white py-8">
//         <div className="max-w-7xl mx-auto px-4 text-center">
//           <p className="text-gray-400">
//             © 2025 Mock Interview AI. All rights reserved.
//           </p>
//         </div>
//       </footer>
//     </div>
//   );
// }

import React from 'react';
import Link from 'next/link';
import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import { Sparkles, Brain, TrendingUp, Award, Zap, CheckCircle, ArrowRight, MessageSquare, BarChart3, Users } from 'lucide-react';

export default async function ModernLandingPage() {
  const user = await currentUser();

  // If user is logged in, redirect to dashboard
  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">InterviewAI</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/sign-in">
                <button className="px-6 py-2 text-slate-300 hover:text-white transition-colors">
                  Sign In
                </button>
              </Link>
              <Link href="/sign-up">
                <button className="px-6 py-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-violet-500/50 transition-all">
                  Get Started
                </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-fuchsia-500/30 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-violet-500/10 border border-violet-500/20 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-violet-400" />
              <span className="text-sm text-violet-300 font-medium">AI-Powered Interview Practice</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">Master Your</span>
              <br />
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 text-transparent bg-clip-text">
                Next Interview
              </span>
            </h1>

            <p className="text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Practice with AI, get instant feedback, and land your dream job.
              Our intelligent platform adapts to your skill level and provides personalized coaching.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Link href="/sign-up">
                <button className="group px-8 py-4 bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white rounded-xl font-semibold hover:shadow-2xl hover:shadow-violet-500/50 transition-all flex items-center gap-2">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <button className="px-8 py-4 bg-slate-800/50 border border-slate-700 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all">
                Watch Demo
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center gap-8 text-slate-400 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-violet-400" />
                <span>10,000+ Interviews</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-violet-400" />
                <span>95% Success Rate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-violet-400" />
                <span>4.9/5 Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-slate-400">
            Powerful features designed to make you interview-ready
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Feature Card 1 */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center mb-6">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">AI-Powered Questions</h3>
              <p className="text-slate-400 leading-relaxed">
                Get contextual questions that adapt to your responses and skill level in real-time
              </p>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-fuchsia-500 to-pink-500 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Instant Feedback</h3>
              <p className="text-slate-400 leading-relaxed">
                Receive detailed evaluation immediately after each answer with actionable insights
              </p>
            </div>
          </div>

          {/* Feature Card 3 */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-blue-500 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Progress Tracking</h3>
              <p className="text-slate-400 leading-relaxed">
                Monitor your improvement over time with detailed analytics and performance metrics
              </p>
            </div>
          </div>

          {/* Feature Card 4 */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-500 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Voice & Text Support</h3>
              <p className="text-slate-400 leading-relaxed">
                Practice with voice or text responses for maximum flexibility and realistic practice
              </p>
            </div>
          </div>

          {/* Feature Card 5 */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Detailed Analytics</h3>
              <p className="text-slate-400 leading-relaxed">
                Visualize your strengths and weaknesses across different interview categories
              </p>
            </div>
          </div>

          {/* Feature Card 6 */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-500 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Multiple Categories</h3>
              <p className="text-slate-400 leading-relaxed">
                Practice technical, behavioral, HR, and system design interviews all in one place
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 rounded-3xl p-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 text-transparent bg-clip-text mb-2">
                50K+
              </div>
              <div className="text-slate-400">Interviews Conducted</div>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 text-transparent bg-clip-text mb-2">
                95%
              </div>
              <div className="text-slate-400">Success Rate</div>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 text-transparent bg-clip-text mb-2">
                15K+
              </div>
              <div className="text-slate-400">Active Users</div>
            </div>
            <div>
              <div className="text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 text-transparent bg-clip-text mb-2">
                4.9/5
              </div>
              <div className="text-slate-400">User Rating</div>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-400">
            Get started in minutes with our simple 3-step process
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Choose Your Focus</h3>
              <p className="text-slate-400">
                Select interview type, category, and difficulty level that matches your goals
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Practice with AI</h3>
              <p className="text-slate-400">
                Answer adaptive questions via voice or text and get real-time guidance
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Review & Improve</h3>
              <p className="text-slate-400">
                Get detailed feedback, track progress, and master your interview skills
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="relative overflow-hidden bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-3xl p-12 md:p-16 text-center">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

          <div className="relative">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Ace Your Interview?
            </h2>
            <p className="text-xl text-violet-100 mb-8 max-w-2xl mx-auto">
              Join thousands of successful candidates who landed their dream jobs with our AI-powered platform
            </p>
            <Link href="/sign-up">
              <button className="group px-8 py-4 bg-white text-violet-600 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-white/50 transition-all inline-flex items-center gap-2">
                Start Your Free Trial
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <p className="text-violet-100 text-sm mt-4">No credit card required • 7 days free trial</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">InterviewAI</span>
              </div>
              <p className="text-slate-400 text-sm">
                Master your interview skills with AI-powered practice and feedback
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Demo</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Guides</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-slate-400 text-sm">
            <p>© 2025 InterviewAI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}