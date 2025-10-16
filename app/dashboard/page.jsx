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
  const user = await currentUser();
  const stats = (await getStats(user.id)) || {
    totalInterviews: 0,
    completedInterviews: 0,
    averageScore: 0,
    currentStreak: 0,
    recentInterviews: [],
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">
                Welcome back, {user.firstName || user.username || "there"}! 👋
              </h1>
              <p className="text-blue-100 text-lg">
                Ready to practice and improve your interview skills?
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Interviews Card */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-blue-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">🎯</div>
              </div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Total Interviews
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {stats.totalInterviews}
              </p>
            </CardContent>
          </Card>

          {/* Completed Card */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-green-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                  <PlayCircle className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">✅</div>
              </div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Completed
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                {stats.completedInterviews}
              </p>
            </CardContent>
          </Card>

          {/* Average Score Card */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-purple-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">📊</div>
              </div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Average Score
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {stats.averageScore}%
              </p>
            </CardContent>
          </Card>

          {/* Current Streak Card */}
          <Card className="border-0 shadow-xl bg-gradient-to-br from-white to-orange-50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
                  <Flame className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl">🔥</div>
              </div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Current Streak
              </p>
              <p className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
                {stats.currentStreak}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-white transition-colors">
                  <PlayCircle className="w-6 h-6 text-white group-hover:text-blue-600 transition-colors" />
                </div>
                <CardTitle className="text-2xl group-hover:text-white transition-colors">
                  Start New Interview
                </CardTitle>
              </div>
              <CardDescription className="text-base group-hover:text-blue-100 transition-colors">
                Choose your interview type and begin practicing immediately
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <Link href="/interview/new">
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full bg-white text-blue-600 hover:bg-blue-50 group-hover:bg-blue-600 group-hover:text-white"
                >
                  <PlayCircle className="w-5 h-5 mr-2" />
                  Start Interview
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <CardHeader className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-white transition-colors">
                  <TrendingUp className="w-6 h-6 text-white group-hover:text-purple-600 transition-colors" />
                </div>
                <CardTitle className="text-2xl group-hover:text-white transition-colors">
                  View Analytics
                </CardTitle>
              </div>
              <CardDescription className="text-base group-hover:text-purple-100 transition-colors">
                Track your progress and identify areas for improvement
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10">
              <Link href="/analytics">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-2 hover:bg-purple-50 group-hover:bg-white group-hover:text-purple-600 group-hover:border-white"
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
        <Card className="border-0 shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
            <CardTitle className="text-2xl flex items-center gap-2">
              <Trophy className="w-6 h-6 text-blue-600" />
              Recent Interviews
            </CardTitle>
            <CardDescription className="text-base">
              Your latest practice sessions
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {stats.totalInterviews === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <PlayCircle className="w-12 h-12 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  No interviews yet
                </h3>
                <p className="text-gray-600 mb-6 max-w-md mx-auto">
                  Start your first interview to see your practice history here
                </p>
                <Link href="/interview/new">
                  <Button variant="primary" size="lg">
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
                    className="flex items-center justify-between p-5 border-2 border-gray-100 rounded-xl hover:border-blue-200 hover:bg-blue-50 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div
                        className={`w-14 h-14 rounded-xl flex items-center justify-center shadow-lg ${
                          interview.status === "completed"
                            ? "bg-gradient-to-br from-green-500 to-emerald-600"
                            : interview.status === "in_progress"
                            ? "bg-gradient-to-br from-blue-500 to-indigo-600"
                            : "bg-gradient-to-br from-gray-400 to-gray-500"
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
                          <h3 className="font-bold text-gray-900 text-lg capitalize">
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
                        <div className="flex items-center gap-4 text-sm text-gray-600">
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
                          <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            {interview.scores?.average
                              ? Math.round(interview.scores.average)
                              : interview.scores?.overall
                              ? Math.round(interview.scores.overall)
                              : "N/A"}
                          </div>
                          <div className="text-xs text-gray-600 font-medium">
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
                        className="group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-colors"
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
    </AppLayout>
  );
}
