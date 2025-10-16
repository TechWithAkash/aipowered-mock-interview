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
  Flame,
} from "lucide-react";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Interview from "@/models/Interview";
import DashboardLayout from "@/components/layout/DashboardLayout";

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
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl p-8 shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-fuchsia-500/20 via-transparent to-transparent"></div>
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-xl border border-white/20">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome back, {user.firstName || user.username || "there"}! 👋
              </h1>
              <p className="text-violet-100 text-lg">
                Ready to practice and improve your interview skills?
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Interviews Card */}
          <Card className="glass border border-slate-800/50 hover:border-violet-500/50 shadow-xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-violet-500/50 transition-shadow">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">🎯</div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Total Interviews
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                {stats.totalInterviews}
              </p>
            </CardContent>
          </Card>

          {/* Completed Card */}
          <Card className="glass border border-slate-800/50 hover:border-emerald-500/50 shadow-xl hover:shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-emerald-500/50 transition-shadow">
                  <PlayCircle className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">✅</div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Completed
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-emerald-500 to-green-500 bg-clip-text text-transparent">
                {stats.completedInterviews}
              </p>
            </CardContent>
          </Card>

          {/* Average Score Card */}
          <Card className="glass border border-slate-800/50 hover:border-purple-500/50 shadow-xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">📊</div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Average Score
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                {stats.averageScore}%
              </p>
            </CardContent>
          </Card>

          {/* Current Streak Card */}
          <Card className="glass border border-slate-800/50 hover:border-orange-500/50 shadow-xl hover:shadow-orange-500/10 transition-all duration-300 hover:-translate-y-1 group">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-orange-500/50 transition-shadow">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">🔥</div>
              </div>
              <p className="text-sm font-medium text-slate-400 mb-1">
                Current Streak
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                {stats.currentStreak}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="glass border border-slate-800/50 hover:border-violet-500/50 shadow-xl hover:shadow-violet-500/20 transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-violet-500/50 transition-shadow">
                  <PlayCircle className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-white group-hover:text-violet-300 transition-colors">
                  Start New Interview
                </CardTitle>
              </div>
              <CardDescription className="text-base text-slate-400 group-hover:text-slate-300 transition-colors">
                Choose your interview type and begin practicing immediately
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <Link href="/interview/new">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 shadow-lg hover:shadow-violet-500/50"
                >
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Start Interview
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="glass border border-slate-800/50 hover:border-purple-500/50 shadow-xl hover:shadow-purple-500/20 transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-purple-500/50 transition-shadow">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl text-white group-hover:text-purple-300 transition-colors">
                  View Analytics
                </CardTitle>
              </div>
              <CardDescription className="text-base text-slate-400 group-hover:text-slate-300 transition-colors">
                Track your progress and identify areas for improvement
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <Link href="/analytics">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-2 border-slate-700 hover:border-purple-500 hover:bg-purple-500/10 text-white shadow-lg hover:shadow-purple-500/50"
                >
                  <TrendingUp className="w-5 h-5 mr-2" />
                  View Analytics
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Recent Interviews */}
        <Card className="glass border border-slate-800/50 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 backdrop-blur-xl border-b border-slate-800/50">
            <CardTitle className="text-2xl flex items-center gap-2 text-white">
              <Trophy className="w-6 h-6 text-violet-400" />
              Recent Interviews
            </CardTitle>
            <CardDescription className="text-base text-slate-400">
              Your latest practice sessions
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {stats.totalInterviews === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 rounded-full mx-auto mb-6 flex items-center justify-center backdrop-blur-xl border border-violet-500/30">
                  <PlayCircle className="w-12 h-12 text-violet-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  No interviews yet
                </h3>
                <p className="text-slate-400 mb-6 max-w-md mx-auto">
                  Start your first interview to see your practice history here
                </p>
                <Link href="/interview/new">
                  <Button
                    variant="primary"
                    size="lg"
                    className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 shadow-lg hover:shadow-violet-500/50"
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Start Your First Interview
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {stats.recentInterviews.map((interview) => (
                  <div
                    key={interview._id.toString()}
                    className="flex items-center justify-between p-5 border-2 border-slate-800/50 rounded-xl hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-200 group backdrop-blur-xl"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg ${
                          interview.status === "completed"
                            ? "bg-gradient-to-br from-emerald-500 to-green-600"
                            : interview.status === "in_progress"
                            ? "bg-gradient-to-br from-violet-500 to-fuchsia-600"
                            : "bg-gradient-to-br from-slate-600 to-slate-700"
                        }`}
                      >
                        {interview.status === "completed" ? (
                          <Award className="w-7 h-7 text-white" />
                        ) : (
                          <PlayCircle className="w-7 h-7 text-white" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-bold text-white text-lg capitalize">
                            {interview.config.type} Interview
                          </h3>
                          <Badge
                            variant={
                              interview.status === "completed"
                                ? "success"
                                : interview.status === "in_progress"
                                ? "info"
                                : "default"
                            }
                            className="text-sm"
                          >
                            {interview.status.replace("_", " ")}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="capitalize font-medium">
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
                        <div className="text-right mr-4">
                          <div className="text-3xl font-bold bg-gradient-to-r from-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                            {interview.scores?.average
                              ? Math.round(interview.scores.average)
                              : interview.scores?.overall
                              ? Math.round(interview.scores.overall)
                              : "N/A"}
                          </div>
                          <div className="text-xs text-slate-500 font-medium">
                            Score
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
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-slate-700 text-white hover:bg-violet-500 hover:text-white hover:border-violet-500 transition-colors group-hover:shadow-violet-500/30"
                      >
                        {interview.status === "completed"
                          ? "View Results"
                          : "Continue"}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
