"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Label } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Spinner, LoadingOverlay } from "@/components/ui/Loading";
import {
  INTERVIEW_TYPES,
  CATEGORIES,
  DIFFICULTY_LEVELS,
  DURATIONS,
  RESPONSE_MODES,
} from "@/lib/constants";
import { Settings as SettingsIcon, Save } from "lucide-react";

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [preferences, setPreferences] = useState({
    interviewTypes: [],
    categories: [],
    defaultDifficulty: "beginner",
    defaultDuration: 30,
    responseMode: "text",
  });

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    try {
      const response = await fetch("/api/profile");
      if (response.ok) {
        const data = await response.json();
        setPreferences({
          interviewTypes: data.user.preferences?.interviewTypes || [],
          categories: data.user.preferences?.categories || [],
          defaultDifficulty:
            data.user.preferences?.defaultDifficulty || "beginner",
          defaultDuration: data.user.preferences?.defaultDuration || 30,
          responseMode: data.user.preferences?.responseMode || "text",
        });
      }
    } catch (error) {
      console.error("Error fetching preferences:", error);
      setMessage({ type: "error", text: "Failed to load preferences" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ preferences }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: "success",
          text: "Preferences saved successfully!",
        });
      } else {
        setMessage({
          type: "error",
          text: data.error || "Failed to save preferences",
        });
      }
    } catch (error) {
      console.error("Error saving preferences:", error);
      setMessage({ type: "error", text: "An error occurred" });
    } finally {
      setIsSaving(false);
    }
  };

  const toggleInterviewType = (type) => {
    setPreferences((prev) => ({
      ...prev,
      interviewTypes: prev.interviewTypes.includes(type)
        ? prev.interviewTypes.filter((t) => t !== type)
        : [...prev.interviewTypes, type],
    }));
    setMessage({ type: "", text: "" });
  };

  const toggleCategory = (category) => {
    setPreferences((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
    setMessage({ type: "", text: "" });
  };

  if (isLoading) {
    return <LoadingOverlay message="Loading settings..." />;
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          <SettingsIcon className="inline w-8 h-8 mr-2" />
          Interview Preferences
        </h1>
        <p className="text-gray-600">
          Customize your interview experience and default settings
        </p>
      </div>

      {message.text && (
        <div
          className={`mb-6 p-4 rounded-lg ${
            message.type === "success"
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="space-y-6">
        {/* Preferred Interview Types */}
        <Card>
          <CardHeader>
            <CardTitle>Preferred Interview Types</CardTitle>
            <CardDescription>
              Select the types of interviews you want to practice
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {INTERVIEW_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => toggleInterviewType(type.value)}
                  className={`p-4 rounded-lg border-2 text-left transition-colors ${
                    preferences.interviewTypes.includes(type.value)
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl">{type.icon}</span>
                    {preferences.interviewTypes.includes(type.value) && (
                      <Badge variant="primary">Selected</Badge>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {type.label}
                  </h3>
                  <p className="text-sm text-gray-600">{type.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Preferred Categories */}
        <Card>
          <CardHeader>
            <CardTitle>Preferred Categories</CardTitle>
            <CardDescription>
              Choose specific topics you want to focus on
            </CardDescription>
          </CardHeader>
          <CardContent>
            {preferences.interviewTypes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Please select interview types first to see available categories
              </p>
            ) : (
              <div className="space-y-4">
                {preferences.interviewTypes.map((type) => (
                  <div key={type}>
                    <h4 className="font-medium text-gray-900 mb-2 capitalize">
                      {type.replace("-", " ")} Categories
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES[type]?.map((category) => (
                        <button
                          key={category.value}
                          type="button"
                          onClick={() => toggleCategory(category.value)}
                          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                            preferences.categories.includes(category.value)
                              ? "bg-blue-600 text-white"
                              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                          }`}
                        >
                          {category.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Default Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Default Settings</CardTitle>
            <CardDescription>
              Set your preferred defaults for new interviews
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Default Difficulty */}
            <div>
              <Label className="text-base mb-3 block">
                Default Difficulty Level
              </Label>
              <div className="grid md:grid-cols-3 gap-3">
                {DIFFICULTY_LEVELS.map((level) => (
                  <button
                    key={level.value}
                    type="button"
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        defaultDifficulty: level.value,
                      }))
                    }
                    className={`p-4 rounded-lg border-2 text-left transition-colors ${
                      preferences.defaultDifficulty === level.value
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{level.icon}</span>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {level.label}
                    </h4>
                    <p className="text-xs text-gray-600">{level.description}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Default Duration */}
            <div>
              <Label className="text-base mb-3 block">
                Default Interview Duration
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {DURATIONS.map((duration) => (
                  <button
                    key={duration.value}
                    type="button"
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        defaultDuration: duration.value,
                      }))
                    }
                    className={`p-3 rounded-lg border-2 text-center font-medium transition-colors ${
                      preferences.defaultDuration === duration.value
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-200 hover:border-gray-300 text-gray-700"
                    }`}
                  >
                    {duration.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Response Mode */}
            <div>
              <Label className="text-base mb-3 block">
                Preferred Response Mode
              </Label>
              <div className="grid md:grid-cols-3 gap-3">
                {RESPONSE_MODES.map((mode) => (
                  <button
                    key={mode.value}
                    type="button"
                    onClick={() =>
                      setPreferences((prev) => ({
                        ...prev,
                        responseMode: mode.value,
                      }))
                    }
                    className={`p-4 rounded-lg border-2 text-left transition-colors ${
                      preferences.responseMode === mode.value
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{mode.icon}</span>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {mode.label}
                    </h4>
                    <p className="text-xs text-gray-600">{mode.description}</p>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={fetchPreferences}>
            Reset
          </Button>
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? (
              <>
                <Spinner size="sm" className="mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Preferences
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
