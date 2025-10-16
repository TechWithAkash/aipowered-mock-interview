import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import {
  PlayCircle,
  TrendingUp,
  Clock,
  Target,
  ArrowRight,
  Award,
  Sparkles,
  Zap,
  Trophy,
} from "lucide-react";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Interview from "@/models/Interview";
import AppLayout from "@/components/layout/AppLayout";

async function getStats(userId) {
  try {
    await connectDB();

    const user = await User.findOne({ clerkId: userId });
    if (!user) return null;

    const interviews = await Interview.find({ userId: user._id });
    const completedInterviews = interviews.filter(
      (i) => i.status === "completed"
    );

    const avgScore =
      completedInterviews.length > 0
        ? Math.round(
            completedInterviews.reduce(
              (sum, i) => sum + (i.scores?.average || 0),
              0
            ) / completedInterviews.length
          )
        : 0;

    return {
      totalInterviews: interviews.length,
      completedInterviews: completedInterviews.length,
      averageScore: avgScore,
      currentStreak: 0, // TODO: Calculate streak
      recentInterviews: interviews
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    };
  } catch (error) {
    console.error("Error fetching stats:", error);
    return null;
  }
}

export default async function DashboardPage() {
//   const user = await currentUser();
//   const stats = (await getStats(user.id)) || {
//     totalInterviews: 0,
//     completedInterviews: 0,
//     averageScore: 0,
//     currentStreak: 0,
//     recentInterviews: [],
//   };

//   return (
//     <div>
//       {/* Welcome Section */}
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-gray-900 mb-2">
//           Welcome back, {user.firstName || user.username || "there"}! 👋
//         </h1>
//         <p className="text-gray-600">
//           Ready to practice and improve your interview skills?
//         </p>
//       </div>

//       {/* Quick Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">
//                   Total Interviews
//                 </p>
//                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                   {stats.totalInterviews}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
//                 <Target className="w-6 h-6 text-blue-600" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">Completed</p>
//                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                   {stats.completedInterviews}
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
//                 <PlayCircle className="w-6 h-6 text-green-600" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">
//                   Average Score
//                 </p>
//                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                   {stats.averageScore}%
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
//                 <TrendingUp className="w-6 h-6 text-yellow-600" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardContent className="pt-6">
//             <div className="flex items-center justify-between">
//               <div>
//                 <p className="text-sm font-medium text-gray-600">
//                   Current Streak
//                 </p>
//                 <p className="text-3xl font-bold text-gray-900 mt-2">
//                   {stats.currentStreak} 🔥
//                 </p>
//               </div>
//               <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
//                 <Clock className="w-6 h-6 text-purple-600" />
//               </div>
//             </div>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Quick Actions */}
//       <div className="grid md:grid-cols-2 gap-6 mb-8">
//         <Card>
//           <CardHeader>
//             <CardTitle>Start New Interview</CardTitle>
//             <CardDescription>
//               Choose your interview type and begin practicing
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Link href="/interview/new">
//               <Button variant="primary" size="lg" className="w-full">
//                 <PlayCircle className="w-5 h-5 mr-2" />
//                 Start Interview
//               </Button>
//             </Link>
//           </CardContent>
//         </Card>

//         <Card>
//           <CardHeader>
//             <CardTitle>View Analytics</CardTitle>
//             <CardDescription>
//               Track your progress and identify areas for improvement
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <Link href="/analytics">
//               <Button variant="outline" size="lg" className="w-full">
//                 <TrendingUp className="w-5 h-5 mr-2" />
//                 View Analytics
//               </Button>
//             </Link>
//           </CardContent>
//         </Card>
//       </div>

//       {/* Recent Interviews */}
//       <Card>
//         <CardHeader>
//           <CardTitle>Recent Interviews</CardTitle>
//           <CardDescription>Your latest practice sessions</CardDescription>
//         </CardHeader>
//         <CardContent>
//           {stats.totalInterviews === 0 ? (
//             <div className="text-center py-12">
//               <div className="text-gray-400 mb-4">
//                 <PlayCircle className="w-16 h-16 mx-auto" />
//               </div>
//               <h3 className="text-lg font-medium text-gray-900 mb-2">
//                 No interviews yet
//               </h3>
//               <p className="text-gray-600 mb-6">
//                 Start your first interview to see your practice history here
//               </p>
//               <Link href="/interview/new">
//                 <Button variant="primary">Start Your First Interview</Button>
//               </Link>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {stats.recentInterviews.map((interview) => (
//                 <div
//                   key={interview._id.toString()}
//                   className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
//                 >
//                   <div className="flex items-center gap-4 flex-1">
//                     <div
//                       className={`w-12 h-12 rounded-lg flex items-center justify-center ${
//                         interview.status === "completed"
//                           ? "bg-green-100"
//                           : interview.status === "in_progress"
//                           ? "bg-blue-100"
//                           : "bg-gray-100"
//                       }`}
//                     >
//                       {interview.status === "completed" ? (
//                         <Award className="w-6 h-6 text-green-600" />
//                       ) : (
//                         <PlayCircle className="w-6 h-6 text-blue-600" />
//                       )}
//                     </div>

//                     <div className="flex-1">
//                       <div className="flex items-center gap-2 mb-1">
//                         <h3 className="font-semibold text-gray-900 capitalize">
//                           {interview.config.type} Interview
//                         </h3>
//                         <Badge
//                           variant={
//                             interview.status === "completed"
//                               ? "success"
//                               : interview.status === "in_progress"
//                               ? "info"
//                               : "default"
//                           }
//                         >
//                           {interview.status.replace("_", " ")}
//                         </Badge>
//                       </div>
//                       <div className="flex items-center gap-4 text-sm text-gray-600">
//                         <span className="capitalize">
//                           {interview.config.category}
//                         </span>
//                         <span>•</span>
//                         <span className="capitalize">
//                           {interview.config.difficulty}
//                         </span>
//                         <span>•</span>
//                         <span>
//                           {new Date(interview.createdAt).toLocaleDateString(
//                             "en-US",
//                             {
//                               month: "short",
//                               day: "numeric",
//                               year: "numeric",
//                             }
//                           )}
//                         </span>
//                       </div>
//                     </div>

//                     {interview.status === "completed" && (
//                       <div className="text-right">
//                         <div className="text-2xl font-bold text-blue-600">
//                           {interview.scores?.average
//                             ? Math.round(interview.scores.average)
//                             : interview.scores?.overall
//                             ? Math.round(interview.scores.overall)
//                             : "N/A"}
//                         </div>
//                         <div className="text-xs text-gray-600">Score</div>
//                       </div>
//                     )}
//                   </div>

//                   <Link
//                     href={
//                       interview.status === "completed"
//                         ? `/interview/${interview._id}/results`
//                         : `/interview/${interview._id}`
//                     }
//                   >
//                     <Button variant="outline" size="sm">
//                       {interview.status === "completed"
//                         ? "View Results"
//                         : "Continue"}
//                       <ArrowRight className="w-4 h-4 ml-2" />
//                     </Button>
//                   </Link>
//                 </div>
//               ))}
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </div>
//   );
// }

import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import {
  PlayCircle,
  TrendingUp,
  Clock,
  Target,
  ArrowRight,
  Award,
  Sparkles,
  Zap,
} from "lucide-react";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Interview from "@/models/Interview";

async function getStats(userId) {
  try {
    await connectDB();

    const user = await User.findOne({ clerkId: userId });
    if (!user) return null;

    const interviews = await Interview.find({ userId: user._id });
    const completedInterviews = interviews.filter(
      (i) => i.status === "completed"
    );

    const avgScore =
      completedInterviews.length > 0
        ? Math.round(
            completedInterviews.reduce(
              (sum, i) => sum + (i.scores?.average || 0),
              0
            ) / completedInterviews.length
          )
        : 0;

    return {
      totalInterviews: interviews.length,
      completedInterviews: completedInterviews.length,
      averageScore: avgScore,
      currentStreak: 0, // TODO: Calculate streak
      recentInterviews: interviews
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5),
    };
  } catch (error) {
    console.error("Error fetching stats:", error);
    return null;
  }
}

export default async function DashboardPage() {
  const user = await currentUser();
  const stats = (await getStats(user.id)) || {
    totalInterviews: 0,
    completedInterviews: 0,
    averageScore: 0,
    currentStreak: 0,
    recentInterviews: [],
  };

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      {/* Background Gradient Orbs */}
      <div className="fixed top-0 left-0 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="fixed top-40 right-0 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/50">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">
                Welcome back, {user.firstName || user.username || "there"}! 👋
              </h1>
              <p className="text-slate-400 text-lg">
                Ready to practice and improve your interview skills?
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Interviews Card */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-violet-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg shadow-violet-500/30">
                  <Target className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Total Interviews
              </p>
              <p className="text-4xl font-bold text-white">
                {stats.totalInterviews}
              </p>
            </div>
          </div>

          {/* Completed Card */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-green-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                  <PlayCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Completed
              </p>
              <p className="text-4xl font-bold text-white">
                {stats.completedInterviews}
              </p>
            </div>
          </div>

          {/* Average Score Card */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Average Score
              </p>
              <p className="text-4xl font-bold text-white">
                {stats.averageScore}%
              </p>
            </div>
          </div>

          {/* Current Streak Card */}
          <div className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-orange-500/50 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 rounded-2xl transition-opacity"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                  <Clock className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Current Streak
              </p>
              <p className="text-4xl font-bold text-white">
                {stats.currentStreak} 🔥
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Start New Interview Card */}
          <div className="relative bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-2xl p-8 overflow-hidden shadow-xl shadow-violet-500/30">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <PlayCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    Start New Interview
                  </h3>
                  <p className="text-violet-100 text-sm">
                    Choose your interview type and begin practicing
                  </p>
                </div>
              </div>
              <Link href="/interview/new">
                <button className="w-full bg-white text-violet-600 py-3 px-6 rounded-xl font-semibold hover:shadow-lg hover:shadow-white/50 transition-all flex items-center justify-center gap-2 group">
                  <Zap className="w-5 h-5" />
                  Start Interview
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
            </div>
          </div>

          {/* View Analytics Card */}
          <div className="relative bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8 hover:border-slate-600 transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">View Analytics</h3>
                <p className="text-slate-400 text-sm">
                  Track your progress and identify areas for improvement
                </p>
              </div>
            </div>
            <Link href="/analytics">
              <button className="w-full bg-slate-800 border border-slate-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-slate-700 hover:border-slate-500 transition-all flex items-center justify-center gap-2 group">
                <TrendingUp className="w-5 h-5" />
                View Analytics
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
          </div>
        </div>

        {/* Recent Interviews */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 rounded-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">
                Recent Interviews
              </h2>
              <p className="text-slate-400">Your latest practice sessions</p>
            </div>
          </div>

          {stats.totalInterviews === 0 ? (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-violet-500/30">
                <PlayCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                No interviews yet
              </h3>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">
                Start your first interview to see your practice history here
              </p>
              <Link href="/interview/new">
                <button className="bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white py-3 px-8 rounded-xl font-semibold hover:shadow-lg hover:shadow-violet-500/50 transition-all inline-flex items-center gap-2">
                  <PlayCircle className="w-5 h-5" />
                  Start Your First Interview
                </button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {stats.recentInterviews.map((interview) => (
                <div
                  key={interview._id.toString()}
                  className="group bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-violet-500/50 hover:bg-slate-800 transition-all"
                >
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          interview.status === "completed"
                            ? "bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/30"
                            : interview.status === "in_progress"
                            ? "bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg shadow-blue-500/30"
                            : "bg-gradient-to-br from-slate-600 to-slate-500"
                        }`}
                      >
                        {interview.status === "completed" ? (
                          <Award className="w-7 h-7 text-white" />
                        ) : (
                          <PlayCircle className="w-7 h-7 text-white" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <h3 className="text-lg font-bold text-white capitalize">
                            {interview.config.type} Interview
                          </h3>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                              interview.status === "completed"
                                ? "bg-green-500/20 text-green-300 border border-green-500/30"
                                : interview.status === "in_progress"
                                ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                                : "bg-slate-600/20 text-slate-300 border border-slate-500/30"
                            }`}
                          >
                            {interview.status.replace("_", " ")}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-slate-400 flex-wrap">
                          <span className="capitalize">
                            {interview.config.category}
                          </span>
                          <span>•</span>
                          <span className="capitalize">
                            {interview.config.difficulty}
                          </span>
                          <span>•</span>
                          <span>
                            {new Date(interview.createdAt).toLocaleDateString(
                              "en-US",
                              {
                                month: "short",
                                day: "numeric",
                                year: "numeric",
                              }
                            )}
                          </span>
                        </div>
                      </div>

                      {interview.status === "completed" && (
                        <div className="text-right bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 border border-violet-500/30 rounded-xl px-6 py-3 flex-shrink-0">
                          <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 text-transparent bg-clip-text">
                            {interview.scores?.average
                              ? Math.round(interview.scores.average)
                              : interview.scores?.overall
                              ? Math.round(interview.scores.overall)
                              : "N/A"}
                          </div>
                          <div className="text-xs text-slate-400 font-semibold">
                            SCORE
                          </div>
                        </div>
                      )}
                    </div>

                    <Link
                      href={
                        interview.status === "completed"
                          ? `/interview/${interview._id}/results`
                          : `/interview/${interview._id}`
                      }
                    >
                      <button className="bg-slate-700 border border-slate-600 text-white py-2 px-6 rounded-xl font-semibold hover:bg-slate-600 hover:border-slate-500 transition-all flex items-center gap-2 group whitespace-nowrap">
                        {interview.status === "completed"
                          ? "View Results"
                          : "Continue"}
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
