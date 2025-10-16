"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Spinner } from "@/components/ui/Loading";
import {
  INTERVIEW_TYPES,
  CATEGORIES,
  DIFFICULTY_LEVELS,
  DURATIONS,
  QUESTION_COUNTS,
  RESPONSE_MODES,
} from "@/lib/constants";
import { ArrowLeft, ArrowRight, CheckCircle } from "lucide-react";

const STEPS = ["Type", "Category", "Settings", "Review"];

export default function NewInterviewPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState("");

  const [config, setConfig] = useState({
    type: "",
    category: "",
    difficulty: "intermediate",
    duration: 30,
    questionCount: 10,
    responseMode: "text",
  });

  const handleNext = () => {
    setError("");

    // Validation
    if (currentStep === 0 && !config.type) {
      setError("Please select an interview type");
      return;
    }
    if (currentStep === 1 && !config.category) {
      setError("Please select a category");
      return;
    }

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setError("");
    }
  };

  const handleStartInterview = async () => {
    setIsCreating(true);
    setError("");

    try {
      const response = await fetch("/api/interviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      const data = await response.json();

      if (response.ok) {
        // Redirect to interview session
        router.push(`/interview/${data.interview._id}`);
      } else {
        setError(data.error || "Failed to create interview");
        setIsCreating(false);
      }
    } catch (error) {
      console.error("Error creating interview:", error);
      setError("An error occurred. Please try again.");
      setIsCreating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Create New Interview
        </h1>
        <p className="text-gray-600">
          Configure your interview settings and start practicing
        </p>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold ${
                  index <= currentStep
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {index < currentStep ? (
                  <CheckCircle className="w-6 h-6" />
                ) : (
                  index + 1
                )}
              </div>
              <div className="ml-3 flex-1">
                <p
                  className={`font-medium ${
                    index <= currentStep ? "text-gray-900" : "text-gray-500"
                  }`}
                >
                  {step}
                </p>
              </div>
              {index < STEPS.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-4 ${
                    index < currentStep ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-6 p-4 rounded-lg bg-red-50 text-red-800 border border-red-200">
          {error}
        </div>
      )}

      {/* Step Content */}
      <Card>
        <CardContent className="pt-6">
          {/* Step 0: Interview Type */}
          {currentStep === 0 && (
            <div>
              <CardTitle className="mb-2">Select Interview Type</CardTitle>
              <CardDescription className="mb-6">
                Choose the type of interview you want to practice
              </CardDescription>

              <div className="grid md:grid-cols-2 gap-4">
                {INTERVIEW_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => {
                      setConfig({ ...config, type: type.value, category: "" });
                      setError("");
                    }}
                    className={`p-6 rounded-lg border-2 text-left transition-all hover:shadow-md ${
                      config.type === type.value
                        ? "border-blue-600 bg-blue-50 shadow-md"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-4xl">{type.icon}</span>
                      {config.type === type.value && (
                        <CheckCircle className="w-6 h-6 text-blue-600" />
                      )}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {type.label}
                    </h3>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Category */}
          {currentStep === 1 && (
            <div>
              <CardTitle className="mb-2">Select Category</CardTitle>
              <CardDescription className="mb-6">
                Choose a specific topic within{" "}
                {INTERVIEW_TYPES.find((t) => t.value === config.type)?.label}
              </CardDescription>

              <div className="grid md:grid-cols-3 gap-3">
                {CATEGORIES[config.type]?.map((category) => (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => {
                      setConfig({ ...config, category: category.value });
                      setError("");
                    }}
                    className={`p-4 rounded-lg border-2 text-center font-medium transition-all ${
                      config.category === category.value
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Settings */}
          {currentStep === 2 && (
            <div className="space-y-8">
              <div>
                <CardTitle className="mb-2">Difficulty Level</CardTitle>
                <CardDescription className="mb-4">
                  Select the difficulty level that matches your skill level
                </CardDescription>

                <div className="grid md:grid-cols-3 gap-4">
                  {DIFFICULTY_LEVELS.map((level) => (
                    <button
                      key={level.value}
                      type="button"
                      onClick={() =>
                        setConfig({ ...config, difficulty: level.value })
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        config.difficulty === level.value
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="text-3xl mb-2 block">{level.icon}</span>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {level.label}
                      </h4>
                      <p className="text-xs text-gray-600">
                        {level.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <CardTitle className="mb-2">Interview Duration</CardTitle>
                <CardDescription className="mb-4">
                  How long do you want to practice?
                </CardDescription>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {DURATIONS.map((duration) => (
                    <button
                      key={duration.value}
                      type="button"
                      onClick={() =>
                        setConfig({ ...config, duration: duration.value })
                      }
                      className={`p-3 rounded-lg border-2 text-center font-medium transition-all ${
                        config.duration === duration.value
                          ? "border-blue-600 bg-blue-50 text-blue-600"
                          : "border-gray-200 hover:border-gray-300 text-gray-700"
                      }`}
                    >
                      {duration.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <CardTitle className="mb-2">Number of Questions</CardTitle>
                <CardDescription className="mb-4">
                  How many questions do you want to answer?
                </CardDescription>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {QUESTION_COUNTS.map((count) => (
                    <button
                      key={count.value}
                      type="button"
                      onClick={() =>
                        setConfig({ ...config, questionCount: count.value })
                      }
                      className={`p-3 rounded-lg border-2 text-center font-medium transition-all ${
                        config.questionCount === count.value
                          ? "border-blue-600 bg-blue-50 text-blue-600"
                          : "border-gray-200 hover:border-gray-300 text-gray-700"
                      }`}
                    >
                      {count.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <CardTitle className="mb-2">Response Mode</CardTitle>
                <CardDescription className="mb-4">
                  How would you like to answer questions?
                </CardDescription>

                <div className="grid md:grid-cols-3 gap-4">
                  {RESPONSE_MODES.map((mode) => (
                    <button
                      key={mode.value}
                      type="button"
                      onClick={() =>
                        setConfig({ ...config, responseMode: mode.value })
                      }
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        config.responseMode === mode.value
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <span className="text-3xl mb-2 block">{mode.icon}</span>
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {mode.label}
                      </h4>
                      <p className="text-xs text-gray-600">
                        {mode.description}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review */}
          {currentStep === 3 && (
            <div>
              <CardTitle className="mb-2">Review Your Settings</CardTitle>
              <CardDescription className="mb-6">
                Please review your interview configuration before starting
              </CardDescription>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Interview Type</p>
                    <p className="font-semibold text-gray-900">
                      {
                        INTERVIEW_TYPES.find((t) => t.value === config.type)
                          ?.label
                      }
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Category</p>
                    <p className="font-semibold text-gray-900">
                      {
                        CATEGORIES[config.type]?.find(
                          (c) => c.value === config.category
                        )?.label
                      }
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Difficulty</p>
                    <Badge variant="primary">
                      {config.difficulty.charAt(0).toUpperCase() +
                        config.difficulty.slice(1)}
                    </Badge>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Duration</p>
                    <p className="font-semibold text-gray-900">
                      {config.duration} minutes
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Questions</p>
                    <p className="font-semibold text-gray-900">
                      {config.questionCount} questions
                    </p>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Response Mode</p>
                    <Badge variant="info">
                      {
                        RESPONSE_MODES.find(
                          (m) => m.value === config.responseMode
                        )?.label
                      }
                    </Badge>
                  </div>
                </div>

                <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-2">
                    Ready to start?
                  </h4>
                  <p className="text-sm text-blue-800">
                    Your interview will be AI-powered with adaptive questions
                    based on your responses. You'll receive instant feedback and
                    detailed analysis at the end.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="mt-6 flex justify-between">
        <Button
          variant="outline"
          onClick={handleBack}
          disabled={currentStep === 0 || isCreating}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        {currentStep < STEPS.length - 1 ? (
          <Button variant="primary" onClick={handleNext}>
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button
            variant="success"
            size="lg"
            onClick={handleStartInterview}
            disabled={isCreating}
          >
            {isCreating ? (
              <>
                <Spinner size="sm" className="mr-2" />
                Creating Interview...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5 mr-2" />
                Start Interview
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
