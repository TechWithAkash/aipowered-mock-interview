"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Progress from "@/components/ui/Progress";
import { Spinner } from "@/components/ui/Loading";
import {
  TrendingUp,
  TrendingDown,
  Award,
  Target,
  BarChart3,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  Activity,
  Brain,
  Zap,
  Users,
  BookOpen,
  ArrowUp,
  ArrowDown,
  Minus,
} from "lucide-react";

export default function AnalyticsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [interviews, setInterviews] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedPeriod, setSelectedPeriod] = useState("all"); // all, week, month

  useEffect(() => {
    loadAnalytics();
  }, [selectedPeriod]);

  const loadAnalytics = async () => {
    try {
      // Load all completed interviews
      const response = await fetch("/api/interviews?status=completed");
      const data = await response.json();

      if (response.ok) {
        setInterviews(data.interviews || []);
        calculateStats(data.interviews || []);
      }
    } catch (error) {
      console.error("Error loading analytics:", error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (interviewData) => {
    if (!interviewData.length) {
      setStats(null);
      return;
    }

    // Filter by period
    let filteredData = interviewData;
    const now = new Date();

    if (selectedPeriod === "week") {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredData = interviewData.filter(
        (i) => new Date(i.completedAt) > weekAgo
      );
    } else if (selectedPeriod === "month") {
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filteredData = interviewData.filter(
        (i) => new Date(i.completedAt) > monthAgo
      );
    }

    // Calculate overall stats
    const totalInterviews = filteredData.length;
    const avgScore =
      filteredData.reduce((sum, i) => sum + (i.scores?.average || 0), 0) /
      totalInterviews;
    const totalTime = filteredData.reduce(
      (sum, i) =>
        sum +
        i.questions.reduce((qSum, q) => qSum + (q.answer?.timeSpent || 0), 0),
      0
    );
    const totalQuestions = filteredData.reduce(
      (sum, i) => sum + i.questions.length,
      0
    );

    // Performance by category
    const categoryStats = {};
    filteredData.forEach((interview) => {
      const cat = interview.config.category;
      if (!categoryStats[cat]) {
        categoryStats[cat] = { total: 0, avgScore: 0, count: 0 };
      }
      categoryStats[cat].avgScore += interview.scores?.average || 0;
      categoryStats[cat].count += 1;
    });

    Object.keys(categoryStats).forEach((cat) => {
      categoryStats[cat].avgScore = Math.round(
        categoryStats[cat].avgScore / categoryStats[cat].count
      );
    });

    // Performance by difficulty
    const difficultyStats = {};
    filteredData.forEach((interview) => {
      const diff = interview.config.difficulty;
      if (!difficultyStats[diff]) {
        difficultyStats[diff] = { avgScore: 0, count: 0 };
      }
      difficultyStats[diff].avgScore += interview.scores?.average || 0;
      difficultyStats[diff].count += 1;
    });

    Object.keys(difficultyStats).forEach((diff) => {
      difficultyStats[diff].avgScore = Math.round(
        difficultyStats[diff].avgScore / difficultyStats[diff].count
      );
    });

    // Score distribution
    const scoreDistribution = {
      excellent: filteredData.filter((i) => (i.scores?.average || 0) >= 80)
        .length,
      good: filteredData.filter(
        (i) => (i.scores?.average || 0) >= 60 && (i.scores?.average || 0) < 80
      ).length,
      fair: filteredData.filter(
        (i) => (i.scores?.average || 0) >= 40 && (i.scores?.average || 0) < 60
      ).length,
      needsWork: filteredData.filter((i) => (i.scores?.average || 0) < 40)
        .length,
    };

    // Recent trend (last 5 interviews)
    const recentInterviews = filteredData.slice(-5);
    const recentAvg =
      recentInterviews.reduce((sum, i) => sum + (i.scores?.average || 0), 0) /
      Math.max(recentInterviews.length, 1);
    const previousInterviews = filteredData.slice(-10, -5);
    const previousAvg =
      previousInterviews.length > 0
        ? previousInterviews.reduce(
            (sum, i) => sum + (i.scores?.average || 0),
            0
          ) / previousInterviews.length
        : recentAvg;

    const trend = recentAvg - previousAvg;

    setStats({
      totalInterviews,
      avgScore: Math.round(avgScore),
      totalTime,
      totalQuestions,
      avgTimePerQuestion: Math.round(totalTime / Math.max(totalQuestions, 1)),
      categoryStats,
      difficultyStats,
      scoreDistribution,
      trend: Math.round(trend),
      recentAvg: Math.round(recentAvg),
      bestScore: Math.max(...filteredData.map((i) => i.scores?.average || 0)),
      worstScore: Math.min(...filteredData.map((i) => i.scores?.average || 0)),
    });
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m`;
  };

  const getTrendIcon = (trend) => {
    if (trend > 5) return <ArrowUp className="w-5 h-5 text-green-600" />;
    if (trend < -5) return <ArrowDown className="w-5 h-5 text-red-600" />;
    return <Minus className="w-5 h-5 text-gray-600" />;
  };

  const getTrendColor = (trend) => {
    if (trend > 5) return "text-green-600";
    if (trend < -5) return "text-red-600";
    return "text-gray-600";
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!stats || stats.totalInterviews === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-12">
            <BarChart3 className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              No Analytics Data Yet
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Complete your first interview to see your analytics!
            </p>
            <Button
              variant="primary"
              onClick={() => router.push("/interview/new")}
            >
              Start Your First Interview
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                📊 Performance Analytics
              </h1>
              <p className="text-xl text-gray-600">
                Track your progress and improve your skills
              </p>
            </div>

            {/* Period Selector */}
            <div className="flex gap-2 bg-white rounded-lg p-1 shadow-md">
              <Button
                variant={selectedPeriod === "week" ? "primary" : "outline"}
                onClick={() => setSelectedPeriod("week")}
                className="px-4 py-2"
              >
                Last Week
              </Button>
              <Button
                variant={selectedPeriod === "month" ? "primary" : "outline"}
                onClick={() => setSelectedPeriod("month")}
                className="px-4 py-2"
              >
                Last Month
              </Button>
              <Button
                variant={selectedPeriod === "all" ? "primary" : "outline"}
                onClick={() => setSelectedPeriod("all")}
                className="px-4 py-2"
              >
                All Time
              </Button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {/* Total Interviews */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BookOpen className="w-8 h-8 text-blue-600" />
                </div>
                <Badge variant="primary" className="text-lg px-4 py-1">
                  {stats.totalInterviews}
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">
                Total Interviews
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Completed successfully
              </p>
            </CardContent>
          </Card>

          {/* Average Score */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Award className="w-8 h-8 text-green-600" />
                </div>
                <Badge
                  variant={
                    stats.avgScore >= 70
                      ? "success"
                      : stats.avgScore >= 50
                      ? "warning"
                      : "danger"
                  }
                  className="text-lg px-4 py-1"
                >
                  {stats.avgScore}%
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Average Score</h3>
              <p className="text-sm text-gray-500 mt-1">Overall performance</p>
            </CardContent>
          </Card>

          {/* Total Practice Time */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Clock className="w-8 h-8 text-purple-600" />
                </div>
                <Badge variant="info" className="text-lg px-4 py-1">
                  {formatTime(stats.totalTime)}
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Practice Time</h3>
              <p className="text-sm text-gray-500 mt-1">Time invested</p>
            </CardContent>
          </Card>

          {/* Performance Trend */}
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`p-3 rounded-lg ${
                    stats.trend > 5
                      ? "bg-green-100"
                      : stats.trend < -5
                      ? "bg-red-100"
                      : "bg-gray-100"
                  }`}
                >
                  {stats.trend > 5 ? (
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  ) : stats.trend < -5 ? (
                    <TrendingDown className="w-8 h-8 text-red-600" />
                  ) : (
                    <Activity className="w-8 h-8 text-gray-600" />
                  )}
                </div>
                <Badge
                  variant={
                    stats.trend > 5
                      ? "success"
                      : stats.trend < -5
                      ? "danger"
                      : "outline"
                  }
                  className="text-lg px-4 py-1"
                >
                  {stats.trend > 0 ? "+" : ""}
                  {stats.trend}%
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Recent Trend</h3>
              <p className="text-sm text-gray-500 mt-1">Last 5 interviews</p>
            </CardContent>
          </Card>
        </div>

        {/* Score Distribution & Performance by Category */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Score Distribution */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
              <CardTitle className="text-2xl">🎯 Score Distribution</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="bg-green-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <span className="font-semibold text-gray-900">
                        Excellent (80-100%)
                      </span>
                    </div>
                    <span className="font-bold text-green-700 text-lg">
                      {stats.scoreDistribution.excellent}
                    </span>
                  </div>
                  <Progress
                    value={
                      (stats.scoreDistribution.excellent /
                        stats.totalInterviews) *
                      100
                    }
                    className="h-3 bg-green-200"
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <Target className="w-5 h-5 text-blue-600 mr-2" />
                      <span className="font-semibold text-gray-900">
                        Good (60-79%)
                      </span>
                    </div>
                    <span className="font-bold text-blue-700 text-lg">
                      {stats.scoreDistribution.good}
                    </span>
                  </div>
                  <Progress
                    value={
                      (stats.scoreDistribution.good / stats.totalInterviews) *
                      100
                    }
                    className="h-3 bg-blue-200"
                  />
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <Activity className="w-5 h-5 text-yellow-600 mr-2" />
                      <span className="font-semibold text-gray-900">
                        Fair (40-59%)
                      </span>
                    </div>
                    <span className="font-bold text-yellow-700 text-lg">
                      {stats.scoreDistribution.fair}
                    </span>
                  </div>
                  <Progress
                    value={
                      (stats.scoreDistribution.fair / stats.totalInterviews) *
                      100
                    }
                    className="h-3 bg-yellow-200"
                  />
                </div>

                <div className="bg-red-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <XCircle className="w-5 h-5 text-red-600 mr-2" />
                      <span className="font-semibold text-gray-900">
                        Needs Work (&lt;40%)
                      </span>
                    </div>
                    <span className="font-bold text-red-700 text-lg">
                      {stats.scoreDistribution.needsWork}
                    </span>
                  </div>
                  <Progress
                    value={
                      (stats.scoreDistribution.needsWork /
                        stats.totalInterviews) *
                      100
                    }
                    className="h-3 bg-red-200"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance by Category */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b bg-gradient-to-r from-green-50 to-blue-50">
              <CardTitle className="text-2xl">
                📚 Performance by Category
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {Object.entries(stats.categoryStats).map(([category, data]) => (
                  <div key={category} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900 capitalize">
                        {category}
                      </span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-sm">
                          {data.count} interviews
                        </Badge>
                        <span className="font-bold text-blue-700 text-lg">
                          {data.avgScore}%
                        </span>
                      </div>
                    </div>
                    <Progress value={data.avgScore} className="h-3" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance by Difficulty & Recent Activity */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Performance by Difficulty */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b bg-gradient-to-r from-orange-50 to-red-50">
              <CardTitle className="text-2xl">
                ⚡ Performance by Difficulty
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {Object.entries(stats.difficultyStats).map(
                  ([difficulty, data]) => (
                    <div key={difficulty} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-gray-900 capitalize">
                          {difficulty}
                        </span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-sm">
                            {data.count} interviews
                          </Badge>
                          <span className="font-bold text-purple-700 text-lg">
                            {data.avgScore}%
                          </span>
                        </div>
                      </div>
                      <Progress value={data.avgScore} className="h-3" />
                    </div>
                  )
                )}
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
              <CardTitle className="text-2xl">⚡ Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <TrendingUp className="w-6 h-6 text-green-600 mr-3" />
                    <span className="font-semibold text-gray-900">
                      Best Score
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-green-700">
                    {Math.round(stats.bestScore)}%
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                  <div className="flex items-center">
                    <TrendingDown className="w-6 h-6 text-orange-600 mr-3" />
                    <span className="font-semibold text-gray-900">
                      Lowest Score
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-orange-700">
                    {Math.round(stats.worstScore)}%
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center">
                    <Brain className="w-6 h-6 text-blue-600 mr-3" />
                    <span className="font-semibold text-gray-900">
                      Questions Answered
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-blue-700">
                    {stats.totalQuestions}
                  </span>
                </div>

                <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                  <div className="flex items-center">
                    <Zap className="w-6 h-6 text-purple-600 mr-3" />
                    <span className="font-semibold text-gray-900">
                      Avg Time/Question
                    </span>
                  </div>
                  <span className="text-2xl font-bold text-purple-700">
                    {Math.round(stats.avgTimePerQuestion)}s
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Interviews */}
        <Card className="border-0 shadow-lg mb-8">
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
            <CardTitle className="text-2xl">
              📅 Recent Interview History
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-3">
              {interviews
                .slice(-10)
                .reverse()
                .map((interview, index) => (
                  <div
                    key={interview._id}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border-l-4 border-blue-400 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() =>
                      router.push(`/interview/${interview._id}/results`)
                    }
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant="outline" className="capitalize">
                          {interview.config.type}
                        </Badge>
                        <Badge variant="info" className="capitalize">
                          {interview.config.category}
                        </Badge>
                        <Badge variant="outline" className="capitalize">
                          {interview.config.difficulty}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        {new Date(interview.completedAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Score</p>
                        <p className="text-2xl font-bold text-blue-700">
                          {Math.round(interview.scores?.average || 0)}%
                        </p>
                      </div>
                      <Badge
                        variant={
                          (interview.scores?.average || 0) >= 70
                            ? "success"
                            : (interview.scores?.average || 0) >= 50
                            ? "warning"
                            : "danger"
                        }
                        className="text-lg px-4 py-2"
                      >
                        {interview.questions.length} Questions
                      </Badge>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Button
            variant="primary"
            onClick={() => router.push("/dashboard")}
            className="px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            Back to Dashboard
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/interview/new")}
            className="px-8 py-3 text-lg shadow-md hover:shadow-lg transition-shadow"
          >
            Start New Interview
          </Button>
        </div>
      </div>
    </div>
  );
}
