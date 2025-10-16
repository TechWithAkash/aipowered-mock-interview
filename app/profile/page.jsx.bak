"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/Card";
import { Input, Label, Textarea, ErrorMessage } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { Spinner, LoadingOverlay } from "@/components/ui/Loading";
import {
  User,
  Mail,
  MapPin,
  Phone,
  Briefcase,
  Target,
  Plus,
  X,
} from "lucide-react";

const EXPERIENCE_OPTIONS = ["0-1", "1-3", "3-5", "5-10", "10+"];
const SKILL_LEVELS = [
  "novice",
  "beginner",
  "intermediate",
  "advanced",
  "expert",
];

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    profile: {
      location: "",
      phone: "",
      bio: "",
      experience: "",
      currentRole: "",
      targetRole: "",
    },
  });

  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ name: "", level: "beginner" });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await fetch("/api/profile");
      if (response.ok) {
        const data = await response.json();
        setProfileData({
          name: data.user.name || "",
          email: data.user.email || "",
          profile: {
            location: data.user.profile?.location || "",
            phone: data.user.profile?.phone || "",
            bio: data.user.profile?.bio || "",
            experience: data.user.profile?.experience || "",
            currentRole: data.user.profile?.currentRole || "",
            targetRole: data.user.profile?.targetRole || "",
          },
        });
        setSkills(data.user.skills || []);
      }
    } catch (error) {
      console.error("Error fetching profile:", error);
      setMessage({ type: "error", text: "Failed to load profile" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name in profileData) {
      setProfileData((prev) => ({ ...prev, [name]: value }));
    } else {
      setProfileData((prev) => ({
        ...prev,
        profile: { ...prev.profile, [name]: value },
      }));
    }
    setMessage({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "Profile updated successfully!" });
        // Update session with new name
        await update({ name: profileData.name });
      } else {
        setMessage({
          type: "error",
          text: data.error || "Failed to update profile",
        });
      }
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage({ type: "error", text: "An error occurred" });
    } finally {
      setIsSaving(false);
    }
  };

  const handleAddSkill = async () => {
    if (!newSkill.name.trim()) return;

    // Check if skill already exists
    if (
      skills.some((s) => s.name.toLowerCase() === newSkill.name.toLowerCase())
    ) {
      setMessage({ type: "error", text: "Skill already added" });
      return;
    }

    const updatedSkills = [
      ...skills,
      { name: newSkill.name.trim(), level: newSkill.level },
    ];

    try {
      const response = await fetch("/api/profile/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ skills: updatedSkills }),
      });

      if (response.ok) {
        const data = await response.json();
        setSkills(data.skills);
        setNewSkill({ name: "", level: "beginner" });
        setMessage({ type: "success", text: "Skill added!" });
      }
    } catch (error) {
      console.error("Error adding skill:", error);
      setMessage({ type: "error", text: "Failed to add skill" });
    }
  };

  const handleRemoveSkill = async (skillName) => {
    try {
      const response = await fetch(
        `/api/profile/skills?name=${encodeURIComponent(skillName)}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        const data = await response.json();
        setSkills(data.skills);
        setMessage({ type: "success", text: "Skill removed!" });
      }
    } catch (error) {
      console.error("Error removing skill:", error);
      setMessage({ type: "error", text: "Failed to remove skill" });
    }
  };

  if (isLoading) {
    return <LoadingOverlay message="Loading profile..." />;
  }

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Profile Settings
        </h1>
        <p className="text-gray-600">
          Manage your personal information and skills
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

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>Your personal details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  name="name"
                  value={profileData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Email
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={profileData.email}
                  disabled
                  className="mt-1 bg-gray-50"
                />
              </div>

              <div>
                <Label htmlFor="location">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Location
                </Label>
                <Input
                  id="location"
                  name="location"
                  value={profileData.profile.location}
                  onChange={handleInputChange}
                  placeholder="San Francisco, CA"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phone">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Phone
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={profileData.profile.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 000-0000"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                name="bio"
                value={profileData.profile.bio}
                onChange={handleInputChange}
                placeholder="Tell us about yourself..."
                rows={3}
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Professional Information */}
        <Card>
          <CardHeader>
            <CardTitle>Professional Information</CardTitle>
            <CardDescription>Your work experience and goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="experience">Years of Experience</Label>
                <select
                  id="experience"
                  name="experience"
                  value={profileData.profile.experience}
                  onChange={handleInputChange}
                  className="mt-1 w-full h-11 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <option value="">Select experience</option>
                  {EXPERIENCE_OPTIONS.map((exp) => (
                    <option key={exp} value={exp}>
                      {exp} years
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="currentRole">
                  <Briefcase className="w-4 h-4 inline mr-2" />
                  Current Role
                </Label>
                <Input
                  id="currentRole"
                  name="currentRole"
                  value={profileData.profile.currentRole}
                  onChange={handleInputChange}
                  placeholder="Software Engineer"
                  className="mt-1"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="targetRole">
                <Target className="w-4 h-4 inline mr-2" />
                Target Role
              </Label>
              <Input
                id="targetRole"
                name="targetRole"
                value={profileData.profile.targetRole}
                onChange={handleInputChange}
                placeholder="Senior Software Engineer"
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end gap-4">
          <Button type="button" variant="outline" onClick={fetchProfile}>
            Reset
          </Button>
          <Button type="submit" variant="primary" disabled={isSaving}>
            {isSaving ? (
              <>
                <Spinner size="sm" className="mr-2" />
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </Button>
        </div>
      </form>

      {/* Skills Section */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Skills & Expertise</CardTitle>
          <CardDescription>
            Add and manage your technical skills
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Add new skill */}
            <div className="flex gap-2">
              <Input
                placeholder="Skill name (e.g., React, Python)"
                value={newSkill.name}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, name: e.target.value })
                }
                className="flex-1"
              />
              <select
                value={newSkill.level}
                onChange={(e) =>
                  setNewSkill({ ...newSkill, level: e.target.value })
                }
                className="h-11 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                {SKILL_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </option>
                ))}
              </select>
              <Button type="button" variant="primary" onClick={handleAddSkill}>
                <Plus className="w-4 h-4 mr-1" />
                Add
              </Button>
            </div>

            {/* Skills list */}
            {skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge
                    key={index}
                    variant="primary"
                    className="text-sm py-1.5 px-3"
                  >
                    <span className="font-medium">{skill.name}</span>
                    <span className="mx-2">•</span>
                    <span className="text-xs opacity-80">{skill.level}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill.name)}
                      className="ml-2 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No skills added yet. Add your first skill above!
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
