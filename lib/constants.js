/**
 * Application Constants
 */

export const INTERVIEW_TYPES = [
    { value: 'technical', label: 'Technical', icon: '💻', description: 'Coding and technical problem-solving' },
    { value: 'behavioral', label: 'Behavioral', icon: '🎯', description: 'Leadership and soft skills' },
    { value: 'hr', label: 'HR Round', icon: '👔', description: 'General HR and cultural fit questions' },
    { value: 'system-design', label: 'System Design', icon: '🏗️', description: 'Architecture and design questions' },
    { value: 'coding', label: 'Coding', icon: '⚡', description: 'Live coding challenges' },
];

export const CATEGORIES = {
    technical: [
        { value: 'javascript', label: 'JavaScript' },
        { value: 'python', label: 'Python' },
        { value: 'react', label: 'React' },
        { value: 'nodejs', label: 'Node.js' },
        { value: 'java', label: 'Java' },
        { value: 'cpp', label: 'C++' },
        { value: 'database', label: 'Database/SQL' },
        { value: 'algorithms', label: 'Data Structures & Algorithms' },
    ],
    behavioral: [
        { value: 'leadership', label: 'Leadership' },
        { value: 'teamwork', label: 'Teamwork' },
        { value: 'communication', label: 'Communication' },
        { value: 'problem-solving', label: 'Problem Solving' },
        { value: 'conflict-resolution', label: 'Conflict Resolution' },
    ],
    hr: [
        { value: 'general', label: 'General HR' },
        { value: 'motivation', label: 'Motivation' },
        { value: 'culture-fit', label: 'Culture Fit' },
        { value: 'career-goals', label: 'Career Goals' },
    ],
    'system-design': [
        { value: 'web-systems', label: 'Web Systems' },
        { value: 'distributed-systems', label: 'Distributed Systems' },
        { value: 'scalability', label: 'Scalability' },
        { value: 'microservices', label: 'Microservices' },
    ],
    coding: [
        { value: 'arrays', label: 'Arrays' },
        { value: 'strings', label: 'Strings' },
        { value: 'trees', label: 'Trees' },
        { value: 'graphs', label: 'Graphs' },
        { value: 'dynamic-programming', label: 'Dynamic Programming' },
    ],
};

export const DIFFICULTY_LEVELS = [
    { value: 'beginner', label: 'Beginner', icon: '🌱', description: 'Suitable for entry-level candidates' },
    { value: 'intermediate', label: 'Intermediate', icon: '🚀', description: 'For candidates with 2-5 years experience' },
    { value: 'advanced', label: 'Advanced', icon: '⚡', description: 'For senior-level candidates' },
];

export const DURATIONS = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 45, label: '45 minutes' },
    { value: 60, label: '60 minutes' },
];

export const QUESTION_COUNTS = [
    { value: 5, label: '5 questions' },
    { value: 8, label: '8 questions' },
    { value: 10, label: '10 questions' },
    { value: 15, label: '15 questions' },
];

export const RESPONSE_MODES = [
    { value: 'text', label: 'Text Only', icon: '✍️', description: 'Type your answers' },
    { value: 'voice', label: 'Voice Only', icon: '🎤', description: 'Speak your answers' },
    { value: 'both', label: 'Both', icon: '🔄', description: 'Choose per question' },
];

export const USER_ROLES = {
    CANDIDATE: 'candidate',
    ADMIN: 'admin',
};

export const INTERVIEW_STATUS = {
    NOT_STARTED: 'not_started',
    IN_PROGRESS: 'in_progress',
    COMPLETED: 'completed',
    ABANDONED: 'abandoned',
};

export const PERFORMANCE_DIMENSIONS = [
    { key: 'technical', label: 'Technical Knowledge', icon: '🧠' },
    { key: 'communication', label: 'Communication', icon: '💬' },
    { key: 'problemSolving', label: 'Problem Solving', icon: '🔍' },
    { key: 'timeManagement', label: 'Time Management', icon: '⏱️' },
];

export const SKILL_LEVELS = {
    NOVICE: 'novice',
    BEGINNER: 'beginner',
    INTERMEDIATE: 'intermediate',
    ADVANCED: 'advanced',
    EXPERT: 'expert',
};

export const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
export const ALLOWED_RESUME_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export const INTERVIEW_SESSION_TIMEOUT = 2 * 60 * 60 * 1000; // 2 hours in milliseconds
export const SESSION_EXPIRY_DAYS = 7;
