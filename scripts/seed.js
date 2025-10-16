import connectDB from '../lib/db.js';
import QuestionBank from '../models/QuestionBank.js';

const seedQuestions = [
    // Technical - JavaScript
    {
        text: "What is the difference between `let`, `const`, and `var` in JavaScript?",
        type: "technical",
        category: "javascript",
        difficulty: "beginner",
        modelAnswer: "var is function-scoped and can be redeclared, let is block-scoped and cannot be redeclared but can be reassigned, const is block-scoped and cannot be redeclared or reassigned.",
        evaluationCriteria: {
            keyPoints: ["scope differences", "reassignment", "redeclaration", "hoisting"],
            requiredConcepts: ["block scope", "function scope"],
            optionalConcepts: ["temporal dead zone", "hoisting behavior"],
            commonMistakes: ["confusing scope types", "not mentioning const immutability"],
        },
        tags: ["javascript", "variables", "scope"],
        source: "seed",
    },
    {
        text: "Explain closures in JavaScript with an example.",
        type: "technical",
        category: "javascript",
        difficulty: "intermediate",
        modelAnswer: "A closure is when an inner function has access to variables from an outer function's scope, even after the outer function has returned. Example: function outer() { let count = 0; return function inner() { return ++count; } }",
        evaluationCriteria: {
            keyPoints: ["lexical scoping", "access to outer scope", "persistence", "example provided"],
            requiredConcepts: ["function scope", "variable persistence"],
            optionalConcepts: ["memory implications", "practical use cases"],
            commonMistakes: ["not providing example", "unclear explanation"],
        },
        tags: ["javascript", "closures", "scope"],
        source: "seed",
    },

    // Technical - React
    {
        text: "What are React Hooks and why were they introduced?",
        type: "technical",
        category: "react",
        difficulty: "beginner",
        modelAnswer: "React Hooks are functions that let you use state and lifecycle features in functional components. They were introduced to avoid class components, enable code reuse, and make components easier to understand.",
        evaluationCriteria: {
            keyPoints: ["functional components", "state management", "lifecycle", "code reuse"],
            requiredConcepts: ["useState", "useEffect"],
            optionalConcepts: ["custom hooks", "rules of hooks"],
            commonMistakes: ["only mentioning useState", "not explaining benefits"],
        },
        tags: ["react", "hooks", "functional-components"],
        source: "seed",
    },
    {
        text: "Explain the Virtual DOM and how React uses it to improve performance.",
        type: "technical",
        category: "react",
        difficulty: "intermediate",
        modelAnswer: "The Virtual DOM is a lightweight copy of the actual DOM. React uses it to batch updates, compare changes (diffing), and update only the parts of the real DOM that changed, minimizing expensive DOM manipulations.",
        evaluationCriteria: {
            keyPoints: ["virtual representation", "diffing algorithm", "batching updates", "performance benefit"],
            requiredConcepts: ["reconciliation", "DOM manipulation cost"],
            optionalConcepts: ["fiber architecture", "keys importance"],
            commonMistakes: ["not explaining performance benefit", "vague explanation"],
        },
        tags: ["react", "virtual-dom", "performance"],
        source: "seed",
    },

    // Technical - Python
    {
        text: "What are Python decorators and how do you use them?",
        type: "technical",
        category: "python",
        difficulty: "intermediate",
        modelAnswer: "Decorators are functions that modify the behavior of other functions. They use the @decorator syntax and are commonly used for logging, authentication, caching. Example: @my_decorator def function(): pass",
        evaluationCriteria: {
            keyPoints: ["function wrapper", "@syntax", "use cases", "example"],
            requiredConcepts: ["higher-order functions", "function modification"],
            optionalConcepts: ["functools.wraps", "class decorators"],
            commonMistakes: ["not providing example", "unclear explanation"],
        },
        tags: ["python", "decorators", "functions"],
        source: "seed",
    },

    // Behavioral
    {
        text: "Tell me about a time when you had to work with a difficult team member. How did you handle it?",
        type: "behavioral",
        category: "teamwork",
        difficulty: "beginner",
        modelAnswer: "Use STAR method: Situation (context), Task (challenge), Action (steps taken to address conflict), Result (positive outcome and lessons learned).",
        evaluationCriteria: {
            keyPoints: ["specific example", "conflict resolution", "communication", "positive outcome"],
            requiredConcepts: ["empathy", "problem-solving"],
            optionalConcepts: ["STAR method", "self-reflection"],
            commonMistakes: ["blaming others", "vague answer", "no resolution"],
        },
        tags: ["behavioral", "conflict-resolution", "teamwork"],
        source: "seed",
    },
    {
        text: "Describe a situation where you had to learn a new technology quickly to complete a project.",
        type: "behavioral",
        category: "problem-solving",
        difficulty: "intermediate",
        modelAnswer: "Should describe specific situation, approach to learning (resources, practice), timeline, how they applied it, and the successful outcome.",
        evaluationCriteria: {
            keyPoints: ["learning strategy", "time management", "application", "outcome"],
            requiredConcepts: ["self-learning", "adaptability"],
            optionalConcepts: ["mentorship sought", "documentation"],
            commonMistakes: ["not explaining learning process", "no measurable outcome"],
        },
        tags: ["behavioral", "learning", "adaptability"],
        source: "seed",
    },

    // HR
    {
        text: "Why do you want to work for our company?",
        type: "hr",
        category: "general",
        difficulty: "beginner",
        modelAnswer: "Should show research about the company, alignment with company values, enthusiasm for the role, and how skills match the position. Should be specific, not generic.",
        evaluationCriteria: {
            keyPoints: ["company research", "value alignment", "enthusiasm", "skills match"],
            requiredConcepts: ["personal motivation", "career goals"],
            optionalConcepts: ["company culture fit", "growth opportunities"],
            commonMistakes: ["generic answer", "only about salary", "no research"],
        },
        tags: ["hr", "motivation", "company-fit"],
        source: "seed",
    },
    {
        text: "Where do you see yourself in 5 years?",
        type: "hr",
        category: "career-goals",
        difficulty: "beginner",
        modelAnswer: "Should express career growth aspirations aligned with the role, show ambition but realism, mention skill development, and demonstrate long-term thinking without being too specific.",
        evaluationCriteria: {
            keyPoints: ["career progression", "skill development", "alignment with role", "realistic goals"],
            requiredConcepts: ["ambition", "planning"],
            optionalConcepts: ["leadership aspirations", "technical depth"],
            commonMistakes: ["mentioning other company", "too vague", "unrealistic goals"],
        },
        tags: ["hr", "career-goals", "ambition"],
        source: "seed",
    },

    // System Design
    {
        text: "Design a URL shortening service like bit.ly. How would you handle scalability?",
        type: "system-design",
        category: "web-systems",
        difficulty: "advanced",
        modelAnswer: "Should cover: hash function for URL conversion, database design, caching layer, load balancing, handling collisions, analytics tracking, and scalability considerations like sharding and replication.",
        evaluationCriteria: {
            keyPoints: ["URL encoding", "database design", "caching", "scalability", "collision handling"],
            requiredConcepts: ["hashing", "distributed systems"],
            optionalConcepts: ["CDN usage", "rate limiting", "analytics"],
            commonMistakes: ["no scalability discussion", "missing database design", "no collision strategy"],
        },
        tags: ["system-design", "scalability", "web-services"],
        source: "seed",
    },

    // Coding
    {
        text: "Write a function to reverse a string without using built-in reverse methods.",
        type: "coding",
        category: "strings",
        difficulty: "beginner",
        modelAnswer: "Can use two-pointer approach, iterate from end to start, or use recursion. Example: function reverse(str) { let result = ''; for(let i = str.length - 1; i >= 0; i--) { result += str[i]; } return result; }",
        evaluationCriteria: {
            keyPoints: ["working solution", "correct logic", "handles edge cases"],
            requiredConcepts: ["string manipulation", "iteration"],
            optionalConcepts: ["time complexity", "space complexity"],
            commonMistakes: ["using built-in methods", "not handling empty string"],
        },
        tags: ["coding", "strings", "algorithms"],
        source: "seed",
    },
    {
        text: "Implement a function to find the first non-repeating character in a string.",
        type: "coding",
        category: "strings",
        difficulty: "intermediate",
        modelAnswer: "Use a hash map to count character frequencies, then iterate again to find first character with count 1. Time: O(n), Space: O(1) as max 26 letters.",
        evaluationCriteria: {
            keyPoints: ["hash map usage", "two passes", "correct algorithm", "complexity analysis"],
            requiredConcepts: ["frequency counting", "hash tables"],
            optionalConcepts: ["optimization", "edge cases"],
            commonMistakes: ["inefficient solution", "no complexity mention"],
        },
        tags: ["coding", "strings", "hash-map"],
        source: "seed",
    },
];

async function seedDatabase() {
    try {
        await connectDB();
        console.log('🌱 Starting database seed...');

        // Clear existing questions
        await QuestionBank.deleteMany({});
        console.log('📦 Cleared existing questions');

        // Insert seed questions
        const inserted = await QuestionBank.insertMany(seedQuestions);
        console.log(`✅ Successfully seeded ${inserted.length} questions`);

        // Display summary
        const summary = await QuestionBank.aggregate([
            { $group: { _id: '$type', count: { $sum: 1 } } },
            { $sort: { _id: 1 } },
        ]);

        console.log('\n📊 Questions by type:');
        summary.forEach(item => {
            console.log(`   ${item._id}: ${item.count} questions`);
        });

        console.log('\n🎉 Database seeding completed!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
    seedDatabase();
}

export default seedDatabase;
