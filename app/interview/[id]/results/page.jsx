"use client";

import { useState, useEffect, use } from "react";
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
  CheckCircle,
  XCircle,
  Clock,
  Target,
  BarChart3,
  Download,
  Share2,
  Home,
} from "lucide-react";

export default function InterviewResultsPage({ params }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingFeedback, setGeneratingFeedback] = useState(false);
  const [comprehensiveFeedback, setComprehensiveFeedback] = useState(null);

  useEffect(() => {
    loadInterviewResults();
  }, []);

  const loadInterviewResults = async () => {
    try {
      const response = await fetch(`/api/interviews/${resolvedParams.id}`);
      const data = await response.json();

      if (response.ok && data.interview.status === "completed") {
        setInterview(data.interview);
        // Generate comprehensive feedback
        generateComprehensiveFeedback(data.interview);
      } else {
        alert("Interview not completed or not found");
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Error loading results:", error);
      alert("An error occurred");
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const generateComprehensiveFeedback = async (interviewData) => {
    setGeneratingFeedback(true);
    try {
      const response = await fetch(
        `/api/interviews/${resolvedParams.id}/feedback`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );

      const data = await response.json();
      if (response.ok) {
        setComprehensiveFeedback(data.feedback);
      }
    } catch (error) {
      console.error("Error generating feedback:", error);
    } finally {
      setGeneratingFeedback(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!interview) {
    return null;
  }

  const { scores, metrics } = interview;
  const totalQuestions = interview.questions.length;

  // Recalculate scores from actual question scores if scores.average is 0
  const answeredQuestions = interview.questions.filter(
    (q) => q.evaluation?.score !== undefined
  );
  const calculatedAverage =
    answeredQuestions.length > 0
      ? answeredQuestions.reduce((sum, q) => sum + q.evaluation.score, 0) /
        answeredQuestions.length
      : 0;

  const averageScore = scores?.average || calculatedAverage;
  const overallScore = scores?.overall || calculatedAverage;

  const totalTime = interview.questions.reduce(
    (sum, q) => sum + (q.answer?.timeSpent || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 mb-6 shadow-2xl">
            <Award className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3">
            Interview Complete!
          </h1>
          <p className="text-xl text-gray-600 capitalize">
            {interview.config.type} • {interview.config.category}
          </p>
        </div>

        {/* Overall Score Card */}
        <Card className="mb-8 border-0 shadow-2xl bg-white overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2"></div>
          <CardContent className="pt-10 pb-10">
            <div className="text-center">
              <p className="text-gray-500 text-lg mb-4 font-medium uppercase tracking-wide">
                Overall Score
              </p>
              <div className="relative inline-block">
                <div className="text-8xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6">
                  {Math.round(overallScore)}
                  <span className="text-4xl text-gray-400">/100</span>
                </div>
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
              </div>
              <div className="flex items-center justify-center gap-8 mt-8 flex-wrap">
                <div className="flex items-center bg-green-50 px-6 py-3 rounded-full">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-3" />
                  <div className="text-left">
                    <p className="text-2xl font-bold text-green-700">
                      {
                        interview.questions.filter(
                          (q) => q.evaluation?.score >= 70
                        ).length
                      }
                    </p>
                    <p className="text-xs text-green-600 font-medium">
                      Excellent
                    </p>
                  </div>
                </div>
                <div className="flex items-center bg-yellow-50 px-6 py-3 rounded-full">
                  <Target className="w-6 h-6 text-yellow-600 mr-3" />
                  <div className="text-left">
                    <p className="text-2xl font-bold text-yellow-700">
                      {
                        interview.questions.filter(
                          (q) =>
                            q.evaluation?.score >= 50 &&
                            q.evaluation?.score < 70
                        ).length
                      }
                    </p>
                    <p className="text-xs text-yellow-600 font-medium">Good</p>
                  </div>
                </div>
                <div className="flex items-center bg-red-50 px-6 py-3 rounded-full">
                  <XCircle className="w-6 h-6 text-red-600 mr-3" />
                  <div className="text-left">
                    <p className="text-2xl font-bold text-red-700">
                      {
                        interview.questions.filter(
                          (q) => q.evaluation?.score < 50
                        ).length
                      }
                    </p>
                    <p className="text-xs text-red-600 font-medium">
                      Needs Work
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Metrics Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <BarChart3 className="w-8 h-8 text-blue-600" />
                </div>
                <Badge variant="primary" className="text-lg px-4 py-1">
                  {Math.round(averageScore)}%
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Average Score</h3>
              <p className="text-sm text-gray-500 mt-1">Across all questions</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Clock className="w-8 h-8 text-purple-600" />
                </div>
                <Badge variant="info" className="text-lg px-4 py-1">
                  {formatTime(totalTime)}
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Total Time</h3>
              <p className="text-sm text-gray-500 mt-1">Time spent answering</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Target className="w-8 h-8 text-green-600" />
                </div>
                <Badge variant="success" className="text-lg px-4 py-1">
                  {totalQuestions}
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Questions</h3>
              <p className="text-sm text-gray-500 mt-1">Total answered</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`p-3 rounded-lg ${
                    overallScore >= 70 ? "bg-green-100" : "bg-orange-100"
                  }`}
                >
                  {overallScore >= 70 ? (
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  ) : (
                    <TrendingDown className="w-8 h-8 text-orange-600" />
                  )}
                </div>
                <Badge
                  variant={overallScore >= 70 ? "success" : "warning"}
                  className="text-lg px-4 py-1"
                >
                  {overallScore >= 70 ? "Strong" : "Growing"}
                </Badge>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">Performance</h3>
              <p className="text-sm text-gray-500 mt-1">Overall rating</p>
            </CardContent>
          </Card>
        </div>

        {/* Score Breakdown */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
            <CardTitle className="text-2xl">📊 Score Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-5">
              {answeredQuestions.length > 0 && (
                <>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700 flex items-center">
                        <TrendingUp className="w-4 h-4 mr-2 text-green-600" />
                        Highest Score
                      </span>
                      <span className="font-bold text-green-700 text-lg">
                        {Math.max(
                          ...answeredQuestions.map((q) => q.evaluation.score)
                        )}
                        /100
                      </span>
                    </div>
                    <Progress
                      value={Math.max(
                        ...answeredQuestions.map((q) => q.evaluation.score)
                      )}
                      className="h-3"
                    />
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700 flex items-center">
                        <BarChart3 className="w-4 h-4 mr-2 text-blue-600" />
                        Average Score
                      </span>
                      <span className="font-bold text-blue-700 text-lg">
                        {Math.round(overallScore)}/100
                      </span>
                    </div>
                    <Progress value={overallScore} className="h-3" />
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700 flex items-center">
                        <TrendingDown className="w-4 h-4 mr-2 text-red-600" />
                        Lowest Score
                      </span>
                      <span className="font-bold text-red-700 text-lg">
                        {Math.min(
                          ...answeredQuestions.map((q) => q.evaluation.score)
                        )}
                        /100
                      </span>
                    </div>
                    <Progress
                      value={Math.min(
                        ...answeredQuestions.map((q) => q.evaluation.score)
                      )}
                      className="h-3"
                    />
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* AI-Generated Comprehensive Feedback */}
        {generatingFeedback ? (
          <Card className="mb-8 border-0 shadow-lg">
            <CardContent className="pt-12 pb-12 text-center">
              <Spinner size="lg" className="mb-4" />
              <p className="text-gray-600 text-lg">
                Generating comprehensive AI feedback...
              </p>
            </CardContent>
          </Card>
        ) : (
          comprehensiveFeedback && (
            <Card className="mb-8 border-0 shadow-lg">
              <CardHeader className="border-b bg-gradient-to-r from-green-50 to-blue-50">
                <CardTitle className="text-2xl">
                  🤖 AI Comprehensive Feedback
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {comprehensiveFeedback.overallPerformance && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">
                        Overall Performance
                      </h4>
                      <p className="text-gray-700">
                        {comprehensiveFeedback.overallPerformance}
                      </p>
                    </div>
                  )}

                  {comprehensiveFeedback.strengths?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
                        Key Strengths
                      </h4>
                      <ul className="space-y-2">
                        {comprehensiveFeedback.strengths.map((strength, i) => (
                          <li key={i} className="flex items-start">
                            <CheckCircle className="w-5 h-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{strength}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {comprehensiveFeedback.areasForImprovement?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Target className="w-5 h-5 text-orange-600 mr-2" />
                        Areas for Improvement
                      </h4>
                      <ul className="space-y-2">
                        {comprehensiveFeedback.areasForImprovement.map(
                          (area, i) => (
                            <li key={i} className="flex items-start">
                              <div className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mr-2 mt-0.5 flex-shrink-0">
                                <span className="text-xs text-orange-600 font-bold">
                                  {i + 1}
                                </span>
                              </div>
                              <span className="text-gray-700">{area}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {comprehensiveFeedback.recommendations?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                        <Award className="w-5 h-5 text-blue-600 mr-2" />
                        Recommendations
                      </h4>
                      <ul className="space-y-2">
                        {comprehensiveFeedback.recommendations.map((rec, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-blue-600 mr-2">→</span>
                            <span className="text-gray-700">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )
        )}

        {/* Question-by-Question Review */}
        <Card className="mb-8 border-0 shadow-lg">
          <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50">
            <CardTitle className="text-2xl">
              📝 Question-by-Question Review
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-8">
              {interview.questions.map((question, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-400 pl-6 py-4 bg-gradient-to-r from-gray-50 to-white rounded-r-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <Badge
                          variant="outline"
                          className="text-base px-4 py-1"
                        >
                          Question {index + 1}
                        </Badge>
                        <Badge
                          variant={
                            question.evaluation?.score >= 70
                              ? "success"
                              : question.evaluation?.score >= 50
                              ? "warning"
                              : "danger"
                          }
                          className="text-base px-4 py-1"
                        >
                          {question.evaluation?.score || 0}/100
                        </Badge>
                        <Badge
                          variant="info"
                          className="text-sm px-3 py-1 capitalize"
                        >
                          {question.difficulty}
                        </Badge>
                      </div>
                      <h4 className="font-semibold text-gray-900 text-lg mb-2">
                        {question.text}
                      </h4>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-2 flex items-center">
                        <CheckCircle className="w-4 h-4 mr-2 text-blue-600" />
                        Your Answer:
                      </p>
                      <p className="text-sm text-gray-700 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                        {question.answer?.text || "No answer provided"}
                      </p>
                    </div>

                    {question.evaluation && (
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-700 mb-1">
                          Feedback:
                        </p>
                        <div className="text-sm bg-blue-50 p-3 rounded border-l-4 border-blue-500">
                          {/* Strengths */}
                          {question.evaluation.feedback?.strengths?.length >
                            0 && (
                            <div className="mb-2">
                              <p className="font-semibold text-green-700 mb-1">
                                ✓ Strengths:
                              </p>
                              <ul className="list-disc list-inside text-gray-700 space-y-0.5">
                                {question.evaluation.feedback.strengths.map(
                                  (item, i) => (
                                    <li key={i}>{item}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}

                          {/* Weaknesses */}
                          {question.evaluation.feedback?.weaknesses?.length >
                            0 && (
                            <div className="mb-2">
                              <p className="font-semibold text-orange-700 mb-1">
                                ⚠ Areas to Improve:
                              </p>
                              <ul className="list-disc list-inside text-gray-700 space-y-0.5">
                                {question.evaluation.feedback.weaknesses.map(
                                  (item, i) => (
                                    <li key={i}>{item}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}

                          {/* Suggestions */}
                          {question.evaluation.feedback?.suggestions?.length >
                            0 && (
                            <div>
                              <p className="font-semibold text-blue-700 mb-1">
                                💡 Suggestions:
                              </p>
                              <ul className="list-disc list-inside text-gray-700 space-y-0.5">
                                {question.evaluation.feedback.suggestions.map(
                                  (item, i) => (
                                    <li key={i}>{item}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center gap-6 text-sm text-gray-600 bg-gray-100 px-4 py-2 rounded-lg">
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1 text-gray-500" />
                        Time: {formatTime(question.answer?.timeSpent || 0)}
                      </span>
                      <span className="flex items-center">
                        <Target className="w-4 h-4 mr-1 text-gray-500" />
                        Difficulty:{" "}
                        <span className="capitalize ml-1">
                          {question.difficulty}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-wrap gap-4 justify-center mb-12 mt-8">
          <Button
            variant="primary"
            onClick={() => router.push("/dashboard")}
            className="px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-shadow"
          >
            <Home className="w-5 h-5 mr-2" />
            Back to Dashboard
          </Button>
          <Button
            variant="outline"
            onClick={() => router.push("/interview/new")}
            className="px-8 py-3 text-lg shadow-md hover:shadow-lg transition-shadow"
          >
            Start New Interview
          </Button>
          <Button
            variant="outline"
            disabled
            className="px-6 py-3 text-lg opacity-50 cursor-not-allowed"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Report
          </Button>
          <Button
            variant="outline"
            disabled
            className="px-6 py-3 text-lg opacity-50 cursor-not-allowed"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Results
          </Button>
        </div>
      </div>
    </div>
  );
}
