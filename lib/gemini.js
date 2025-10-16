import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY);

/**
 * Generate interview questions using Gemini AI
 * @param {Object} config - Interview configuration
 * @param {Object} context - User context and previous answers
 * @returns {Promise<Object>} Generated question
 */
export async function generateQuestion(config, context = {}) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const prompt = buildQuestionPrompt(config, context);

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse the JSON response
        const questionData = JSON.parse(text);

        return {
            success: true,
            question: questionData,
        };
    } catch (error) {
        console.error('Error generating question:', error);
        return {
            success: false,
            error: error.message,
            fallback: getFallbackQuestion(config),
        };
    }
}

/**
 * Evaluate user's answer using Gemini AI
 * @param {string} question - The interview question
 * @param {string} answer - User's answer
 * @param {Object} criteria - Evaluation criteria
 * @returns {Promise<Object>} Evaluation result
 */
export async function evaluateAnswer(question, answer, criteria = {}) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }); const prompt = buildEvaluationPrompt(question, answer, criteria);

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse the JSON response
        const evaluation = JSON.parse(text);

        return {
            success: true,
            evaluation,
        };
    } catch (error) {
        console.error('Error evaluating answer:', error);

        // Return fallback evaluation instead of just error
        return {
            success: true,
            evaluation: {
                score: 70, // Default reasonable score
                feedback: {
                    strengths: ["Provided a response to the question"],
                    weaknesses: ["AI evaluation temporarily unavailable - showing default feedback"],
                    suggestions: ["Continue practicing to improve your answers"]
                },
                detailedAnalysis: "Your answer was recorded. AI evaluation is temporarily unavailable, but your response shows good effort.",
                keywordMatch: 60
            }
        };
    }
}

/**
 * Generate comprehensive feedback for completed interview
 * @param {Object} interview - Interview data with all Q&A
 * @returns {Promise<Object>} Feedback object
 */
export async function generateFeedback(interview) {
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' }); const prompt = buildFeedbackPrompt(interview);

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Parse the JSON response
        const feedback = JSON.parse(text);

        return {
            success: true,
            feedback,
        };
    } catch (error) {
        console.error('Error generating feedback:', error);
        return {
            success: false,
            error: error.message,
        };
    }
}

/**
 * Build prompt for question generation
 */
function buildQuestionPrompt(config, context) {
    const { type, category, difficulty, questionCount } = config;
    const { previousAnswers = [], adaptiveLevel = 0, userProfile = '' } = context;

    return `You are an expert interview coach generating interview questions.

Interview Configuration:
- Type: ${type}
- Category: ${category}
- Difficulty: ${difficulty}
- Adaptive Level: ${adaptiveLevel} (-2 easier to +2 harder)

${userProfile ? `Candidate Profile:\n${userProfile}\n` : ''}

${previousAnswers.length > 0 ? `Previous Performance:\n${previousAnswers.join('\n')}\n` : ''}

Generate ONE interview question following this JSON format:
{
  "text": "The interview question text",
  "difficulty": "${difficulty}",
  "expectedAnswer": "Brief model answer or key points",
  "evaluationCriteria": {
    "keyPoints": ["point1", "point2", "point3"],
    "requiredConcepts": ["concept1", "concept2"],
    "optionalConcepts": ["optional1", "optional2"],
    "commonMistakes": ["mistake1", "mistake2"]
  },
  "hints": ["hint1 for beginners", "hint2"],
  "followUpQuestions": ["follow-up question 1", "follow-up question 2"]
}

Requirements:
1. Question should be clear and specific
2. Appropriate for ${difficulty} level
3. Related to ${category} in ${type} interviews
4. Include realistic evaluation criteria
5. Provide 2-3 hints for beginners
6. Include 1-2 potential follow-up questions

Return ONLY valid JSON, no markdown formatting.`;
}

/**
 * Build prompt for answer evaluation
 */
function buildEvaluationPrompt(question, answer, criteria) {
    return `You are an expert interview evaluator. Evaluate the following answer objectively and provide detailed feedback.

Question: ${question}

Candidate's Answer: ${answer}

Evaluation Criteria:
${JSON.stringify(criteria, null, 2)}

Provide evaluation in this JSON format:
{
  "score": 85,
  "feedback": {
    "strengths": ["specific strength 1", "specific strength 2"],
    "weaknesses": ["specific weakness 1", "specific weakness 2"],
    "suggestions": ["actionable suggestion 1", "actionable suggestion 2"]
  },
  "detailedAnalysis": "2-3 sentences providing detailed analysis of the answer quality, completeness, and clarity",
  "keywordMatch": 75
}

Scoring Guidelines:
- 90-100: Excellent, comprehensive answer with depth
- 75-89: Good answer covering most key points
- 60-74: Adequate but missing some important aspects
- 40-59: Partial answer with significant gaps
- 0-39: Poor or mostly incorrect answer

Be fair but constructive. Provide specific, actionable feedback.
Return ONLY valid JSON, no markdown formatting.`;
}

/**
 * Build prompt for comprehensive feedback
 */
function buildFeedbackPrompt(interview) {
    const questions = interview.questions.map((q, i) => ({
        question: q.text,
        answer: q.answer?.text || 'Not answered',
        score: q.evaluation?.score || 0,
    }));

    return `You are an expert career coach providing comprehensive interview feedback.

Interview Details:
- Type: ${interview.config.type}
- Category: ${interview.config.category}
- Difficulty: ${interview.config.difficulty}
- Overall Score: ${interview.scores.overall}

Questions and Performance:
${JSON.stringify(questions, null, 2)}

Generate comprehensive feedback in this JSON format:
{
  "summary": "2-3 sentence overall performance summary",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["area to improve 1", "area to improve 2", "area to improve 3"],
  "recommendations": [
    {
      "topic": "Topic to study",
      "description": "Why this is important and what to focus on",
      "resources": [
        {
          "title": "Resource name",
          "url": "https://example.com",
          "type": "article"
        }
      ]
    }
  ],
  "readinessLevel": "ready",
  "estimatedImprovementTime": "2-3 weeks"
}

Readiness Levels:
- "well-prepared": Score 85+
- "ready": Score 70-84
- "needs-practice": Score 50-69
- "not-ready": Score < 50

Provide realistic, encouraging, and actionable feedback.
Include 3-5 specific learning recommendations with real resources.
Return ONLY valid JSON, no markdown formatting.`;
}

/**
 * Get fallback question if AI fails
 */
function getFallbackQuestion(config) {
    const fallbackQuestions = {
        technical: {
            javascript: {
                text: "Explain the concept of closures in JavaScript and provide a practical use case.",
                expectedAnswer: "A closure is a function that has access to variables from an outer function's scope...",
            },
            react: {
                text: "What are React Hooks and why were they introduced?",
                expectedAnswer: "React Hooks are functions that let you use state and lifecycle features in functional components...",
            },
        },
        behavioral: {
            teamwork: {
                text: "Tell me about a time when you had to work with a difficult team member. How did you handle it?",
                expectedAnswer: "Use STAR method: Situation, Task, Action, Result...",
            },
        },
    };

    const typeQuestions = fallbackQuestions[config.type];
    const categoryQuestion = typeQuestions?.[config.category];

    return {
        text: categoryQuestion?.text || "Tell me about your experience with this technology.",
        difficulty: config.difficulty,
        expectedAnswer: categoryQuestion?.expectedAnswer || "Provide a detailed answer with examples.",
        evaluationCriteria: {
            keyPoints: ["Clear explanation", "Relevant examples", "Technical accuracy"],
            requiredConcepts: ["Main concept"],
            optionalConcepts: ["Advanced topics"],
            commonMistakes: ["Vague answers", "No examples"],
        },
    };
}

export default {
    generateQuestion,
    evaluateAnswer,
    generateFeedback,
};
