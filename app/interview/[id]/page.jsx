"use client";

import { useState, useEffect, useRef, use } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import Progress from "@/components/ui/Progress";
import { Spinner } from "@/components/ui/Loading";
import {
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Volume2,
  Mic,
  Send,
} from "lucide-react";

export default function InterviewSessionPage({ params }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [answer, setAnswer] = useState("");
  const [timeSpent, setTimeSpent] = useState(0);
  const [showEvaluation, setShowEvaluation] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    loadInterview();
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (interview?.status === "in_progress") {
      timerRef.current = setInterval(() => {
        setTimeSpent((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [interview?.status]);

  const loadInterview = async () => {
    try {
      const response = await fetch(`/api/interviews/${resolvedParams.id}`);
      const data = await response.json();

      if (response.ok) {
        setInterview(data.interview);
      } else {
        alert("Failed to load interview");
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Error loading interview:", error);
      alert("An error occurred");
      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  const startInterview = async () => {
    try {
      const response = await fetch(`/api/interviews/${resolvedParams.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start" }),
      });

      const data = await response.json();

      if (response.ok) {
        setInterview({
          ...interview,
          status: "in_progress",
          startedAt: new Date(),
        });
      } else {
        alert(data.error || "Failed to start interview");
      }
    } catch (error) {
      console.error("Error starting interview:", error);
      alert("An error occurred");
    }
  };

  const submitAnswer = async () => {
    if (!answer.trim()) {
      alert("Please provide an answer");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`/api/interviews/${resolvedParams.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "submit_answer",
          answer: {
            text: answer,
            timeSpent: timeSpent,
          },
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setCurrentEvaluation(data.evaluation);
        setShowEvaluation(true);

        if (data.isComplete) {
          // Interview finished
          setTimeout(() => {
            router.push(`/interview/${resolvedParams.id}/results`);
          }, 3000);
        } else {
          // Update to next question after showing evaluation
          setTimeout(() => {
            setInterview((prev) => ({
              ...prev,
              currentQuestionIndex: prev.currentQuestionIndex + 1,
              questions: [...prev.questions, data.nextQuestion],
            }));
            setAnswer("");
            setTimeSpent(0);
            setShowEvaluation(false);
            setCurrentEvaluation(null);
          }, 5000);
        }
      } else {
        alert(data.error || "Failed to submit answer");
      }
    } catch (error) {
      console.error("Error submitting answer:", error);
      alert("An error occurred");
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getWordCount = (text) => {
    return text.trim().split(/\s+/).filter(Boolean).length;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Interview Not Found
        </h2>
        <Button variant="primary" onClick={() => router.push("/dashboard")}>
          Back to Dashboard
        </Button>
      </div>
    );
  }

  const currentQuestion = interview.questions[interview.currentQuestionIndex];
  const progress =
    ((interview.currentQuestionIndex + 1) / interview.config.questionCount) *
    100;

  // Not Started State
  if (interview.status === "not_started") {
    return (
      <div className="max-w-3xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Ready to Start Your Interview?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Interview Type</p>
                  <p className="font-semibold text-gray-900">
                    {interview.config.type}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Category</p>
                  <p className="font-semibold text-gray-900">
                    {interview.config.category}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Difficulty</p>
                  <Badge variant="primary">{interview.config.difficulty}</Badge>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">Questions</p>
                  <p className="font-semibold text-gray-900">
                    {interview.config.questionCount}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">
                  Instructions
                </h4>
                <ul className="text-sm text-blue-800 space-y-2">
                  <li>• Read each question carefully before answering</li>
                  <li>
                    • Take your time to provide thoughtful, detailed responses
                  </li>
                  <li>• You'll receive instant feedback after each answer</li>
                  <li>• Questions will adapt based on your performance</li>
                </ul>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={startInterview}
                className="w-full"
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Start Interview
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // In Progress State
  return (
    <div className="max-w-6xl mx-auto">
      {/* Fixed Timer Badge */}
      <div className="fixed top-20 right-6 bg-white shadow-xl rounded-lg p-4 border-2 border-blue-200 z-10">
        <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
        <div className="text-2xl font-bold text-blue-600 text-center">
          {formatTime(timeSpent)}
        </div>
        <div className="text-xs text-gray-600 text-center">Time Spent</div>
      </div>

      {/* Header with Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Question {interview.currentQuestionIndex + 1} of{" "}
              {interview.config.questionCount}
            </h1>
            <p className="text-gray-600">
              {interview.config.type} • {interview.config.category}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="success">{interview.config.difficulty}</Badge>
            <span className="text-sm text-gray-600 font-medium">
              {Math.round(progress)}% Complete
            </span>
          </div>
        </div>
        <Progress value={progress} className="h-3" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left: Interviewer Section */}
        <div className="md:col-span-1">
          <Card className="bg-gradient-to-br from-gray-900 to-gray-800 text-white border-0 shadow-xl sticky top-20">
            <CardContent className="p-6">
              <div className="w-full aspect-square bg-gray-800 rounded-lg mb-4 flex items-center justify-center border-2 border-gray-700">
                <div className="text-center">
                  <div className="w-20 h-20 bg-blue-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <span className="text-3xl font-bold">AI</span>
                  </div>
                  <div className="text-sm text-gray-400">Active</div>
                </div>
              </div>
              <h3 className="font-bold text-lg mb-1">AI Interviewer</h3>
              <p className="text-sm text-gray-400 mb-4">
                Senior Technical Recruiter
              </p>

              <div className="space-y-3 pt-4 border-t border-gray-700">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Questions Asked</span>
                  <span className="font-semibold">
                    {interview.currentQuestionIndex + 1}/
                    {interview.config.questionCount}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Time Elapsed</span>
                  <span className="font-semibold">{formatTime(timeSpent)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Progress</span>
                  <span className="font-semibold">{Math.round(progress)}%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Question & Answer Section */}
        <div className="md:col-span-2 space-y-6">
          {/* Question Card */}
          {!showEvaluation ? (
            <Card className="mb-6">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl">
                    {currentQuestion?.text}
                  </CardTitle>
                  <Badge variant="info">
                    {currentQuestion?.difficulty || interview.config.difficulty}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Answer Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Answer
                    </label>
                    {interview.config.responseMode === "text" ? (
                      <>
                        <textarea
                          value={answer}
                          onChange={(e) => setAnswer(e.target.value)}
                          placeholder="Type your answer here... Be specific and provide examples."
                          rows={10}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                          disabled={submitting}
                        />
                        {/* Real-time Feedback */}
                        {answer.trim() && (
                          <div className="flex items-center justify-between mt-2 text-sm">
                            <div className="flex items-center gap-4">
                              <span className="text-green-600 font-medium flex items-center gap-1">
                                <CheckCircle className="w-4 h-4" />
                                {getWordCount(answer)} words
                              </span>
                              <span className="text-gray-500">
                                {answer.length} characters
                              </span>
                            </div>
                            <span className="text-gray-400">
                              {getWordCount(answer) >= 50
                                ? "✓ Good length"
                                : "Try to add more details"}
                            </span>
                          </div>
                        )}
                      </>
                    ) : interview.config.responseMode === "voice" ? (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Mic className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">
                          Voice recording coming soon
                        </p>
                        <p className="text-sm text-gray-500">
                          Please use text mode for now
                        </p>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                        <Volume2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                        <p className="text-gray-600 mb-4">
                          Video recording coming soon
                        </p>
                        <p className="text-sm text-gray-500">
                          Please use text mode for now
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">💡 Tip:</span> Use the STAR
                      method (Situation, Task, Action, Result)
                    </div>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={submitAnswer}
                      disabled={submitting || !answer.trim()}
                      className="min-w-[180px]"
                    >
                      {submitting ? (
                        <>
                          <Spinner size="sm" className="mr-2" />
                          Evaluating...
                        </>
                      ) : (
                        <>
                          Submit Answer
                          <Send className="w-4 h-4 ml-2" />
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            /* Evaluation Feedback */
            <Card className="mb-6 border-2 border-green-200 bg-green-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-green-900">
                    Answer Evaluated
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-green-700">Score:</span>
                    <Badge variant="success" className="text-lg px-4 py-1">
                      {currentEvaluation?.score}/100
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Overall Score */}
                  <div>
                    <h4 className="font-semibold text-green-900 mb-2">Score</h4>
                    <p className="text-green-800">
                      You scored <strong>{currentEvaluation?.score}/100</strong>
                    </p>
                  </div>

                  {/* Feedback Strengths */}
                  {currentEvaluation?.feedback?.strengths?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-green-900 mb-2">
                        ✓ Strengths
                      </h4>
                      <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
                        {currentEvaluation.feedback.strengths.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Feedback Weaknesses */}
                  {currentEvaluation?.feedback?.weaknesses?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-green-900 mb-2">
                        ⚠ Areas to Improve
                      </h4>
                      <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
                        {currentEvaluation.feedback.weaknesses.map(
                          (item, i) => (
                            <li key={i}>{item}</li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Feedback Suggestions */}
                  {currentEvaluation?.feedback?.suggestions?.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-green-900 mb-2">
                        💡 Suggestions
                      </h4>
                      <ul className="text-sm text-green-700 list-disc list-inside space-y-1">
                        {currentEvaluation.feedback.suggestions.map(
                          (item, i) => (
                            <li key={i}>{item}</li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {/* Detailed Analysis */}
                  {currentEvaluation?.detailedAnalysis && (
                    <div>
                      <h4 className="font-semibold text-green-900 mb-2">
                        Detailed Analysis
                      </h4>
                      <p className="text-sm text-green-700">
                        {currentEvaluation.detailedAnalysis}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center justify-center pt-4">
                    <Spinner size="sm" className="mr-2" />
                    <span className="text-sm text-green-700">
                      Loading next question...
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Interview Tips Card */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <span className="text-xl">💡</span>
                Interview Tips
              </h4>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>
                    Structure answers using STAR: Situation, Task, Action,
                    Result
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>
                    Provide concrete examples and specific numbers when possible
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>
                    Take a moment to organize your thoughts before responding
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span>•</span>
                  <span>
                    Aim for detailed answers (50+ words) to demonstrate depth
                  </span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
