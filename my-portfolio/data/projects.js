// All the projects on this site. One small list, used by every page.
// "github" is the link to the project's folder. It is empty for work
// that is still in progress.
const projects = [
  {
    slug: "decision-desk",
    title: "DecisionDesk",
    category: "React App",
    description: "Helps you decide between options, with weights and a random pick.",
    details:
      "Add your options, give each one a weight from 1 to 5, and let the app pick one for you. It explains why it picked that option, and it saves your past decisions so you can look back at them.",
    concepts: ["useState", "useEffect", "props", "forms", "localStorage"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/tree/main/decision-desk",
  },
  {
    slug: "skill-track",
    title: "SkillTrack",
    category: "React App",
    description: "Tracks the skills you are learning, with progress bars.",
    details:
      "Add a skill, set a goal for it, and move the progress bar as you learn. Skills can be sorted by category, marked as complete, and the stats bar shows how far along you are overall.",
    concepts: ["components", "props", "useState", "useEffect", "filtering", "localStorage"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/tree/main/skill-track",
  },
  {
    slug: "spend-wise",
    title: "SpendWise",
    category: "React App",
    description: "Splits shared expenses between friends and shows who owes whom.",
    details:
      "Add the people in your group, record each shared expense and who paid it. The app splits every expense equally and shows each person's balance, so everyone knows what they owe.",
    concepts: ["useState", "useEffect", "array methods", "derived state", "localStorage"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/tree/main/spend-wise",
  },
  {
    slug: "focus-flow",
    title: "FocusFlow",
    category: "React App",
    description: "Pomodoro timer with a task list.",
    details:
      "Add tasks with an estimated number of Pomodoro sessions, then start the countdown timer. It switches between work and breaks by itself, plays a sound when a session ends, and logs your finished sessions.",
    concepts: ["useState", "useEffect", "custom hook", "timers", "localStorage"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/tree/main/focus-flow",
  },
  {
    slug: "budget-buddy",
    title: "BudgetBuddy",
    category: "React App",
    description: "Monthly budgets per category, with spending tracking.",
    details:
      "Set a monthly limit for each category, then add your income and expenses. Progress bars show what is left in each category, and the app warns you when you are close to or over a limit.",
    concepts: ["useState", "Context API", "forms", "array methods", "localStorage"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/tree/main/budget-buddy",
  },
  {
    slug: "quiz-forge",
    title: "QuizForge",
    category: "React App",
    description: "Make your own quizzes, take them, and review your score.",
    details:
      "Create a quiz, add questions with four options and one correct answer, then play it one question at a time. At the end you see your score and a full review, and every attempt is saved in your history.",
    concepts: ["useState", "useEffect", "conditional rendering", "component composition", "localStorage"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/tree/main/quiz-forge",
  },
  {
    slug: "cv-page",
    title: "CV Page",
    category: "Web",
    description: "My CV as a plain HTML and CSS web page.",
    details:
      "My first web page: my CV, built with only HTML and CSS. It taught me page structure, headings, lists, and how to style a page with colours and spacing.",
    concepts: ["HTML", "CSS", "page structure"],
    github:
      "https://github.com/Bushra-Saddiq/front-end-development/blob/main/index.html",
  },
  {
    slug: "brand-identity",
    title: "Personal Brand Identity",
    category: "Design",
    description: "My own brand identity — colours, type and logo — in my Cloud and Lavender system.",
    details:
      "My personal brand, built in stages: a Cloud and Lavender colour system with a seasonal accent, Fraunces and Inter type, and a B monogram logo drawn from my own sketches. It is still in progress.",
    concepts: ["brand identity", "colour system", "typography"],
    github: "",
  },
];

export default projects;
