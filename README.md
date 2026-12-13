

🧠 EQ — The Emotional Intelligence Lab

<p align="center">
  <a href="https://science-wizard.github.io/Emotional-intelligence/"><img alt="Visit the live EQ site" src="https://img.shields.io/badge/%E2%9C%A8_Visit_the_Live_Site-EQ_Emotional_Intelligence_Lab-C4604A?style=for-the-badge"></a>
  <br/>
  <a href="https://science-wizard.github.io/Emotional-intelligence/"><strong>🌐 science-wizard.github.io/Emotional-intelligence</strong></a>
</p>

Understand your emotions. Master your responses. Connect deeply with others.

<p align="center">
  An open-source, interactive emotional intelligence development platform.
  <br/>
  <i>Because understanding yourself is one of the greatest skills you can develop.</i>
</p>

## 🌐 Live Site

**👉 https://science-wizard.github.io/Emotional-intelligence/**

The full interactive experience is live on GitHub Pages (served from `main` → `/docs`):

- **Landing page** — warm, classy editorial design: deep warm-plum hero with floating hearts and a breathing-heart visual, ivory body, Fraunces serif + Manrope, scroll-reveal animations (respecting `prefers-reduced-motion`).
- **Learning Academy** — all five Goleman pillars as deep lessons (concept → psychology → real moment → practice → reflection → knowledge check), with progress rings persisted locally.
- **🎭 Scenario Simulator** — the four signature situations (being misunderstood, handling criticism, unreciprocated effort, someone else's success) with step-by-step choices, per-choice feedback, live five-dimension scores, and a debrief.
- **❤️ Emotion Journal** — expressive 10-emotion selector, intensity, situation / triggers / thoughts / response / alternative-response fields, plus an emotional pattern analyzer (most-felt emotions, common triggers). **Private by design: everything stays in `localStorage` on your device — no account, no server.**
- **EQ Assessment** — 15 reflective questions → five-dimension profile with strongest pillar, growth edge, and a suggested learning path (presented as reflective indicators, not a diagnosis).
- **Progress dashboard** — lessons, simulations, journal activity, assessment, and daily challenges gathered in one calm place, plus today's rotating challenge on the home page.

### Run it locally

No build step — it's a dependency-free static site in [`docs/`](docs/) (educational content lives separately in [`docs/data.js`](docs/data.js)):

```bash
python3 -m http.server 8000 --directory docs
# then open http://localhost:8000
```

### Deploy (GitHub Pages)

Pages is configured to serve **`/docs` from the `main` branch** — no `gh-pages` branch, no CI workflows. To update the site, just edit and commit to `main`.

⸻

❤️ 1. What is EQ?

EQ (Emotional Intelligence Lab) is an interactive learning and self-development platform designed to help individuals understand, develop, and progressively master their emotional intelligence.

Most people spend years learning mathematics, science, technology, and professional skills, but very little time learning how to understand their own emotions, navigate relationships, regulate their reactions, or recognize what others might be experiencing.

EQ aims to change that.

The platform transforms emotional intelligence from an abstract psychological concept into a practical, learnable skill through structured educational modules, interactive scenarios, psychological assessments, guided reflection, and real-world exercises.

This isn’t another motivational website filled with inspirational quotes.

It’s a structured emotional intelligence learning environment.

Our philosophy:

You cannot always control what you feel, but you can learn to understand what you feel, why you feel it, and how you choose to respond.

⸻

🎯 2. Our Mission

To make emotional intelligence accessible to everyone and create an environment where people can continuously develop their ability to:

* Understand themselves.
* Recognize and regulate their emotions.
* Develop empathy and compassion.
* Understand different human perspectives.
* Communicate effectively.
* Build healthy relationships.
* Navigate disagreements and conflicts.
* Make thoughtful decisions under emotional pressure.
* Develop psychological resilience.

Our ultimate goal is to help individuals become emotionally mature, self-aware, empathetic, and socially intelligent.

⸻

🧩 3. The Five Pillars of Emotional Intelligence

The educational foundation of EQ will initially follow Daniel Goleman’s five-component framework.

01. Self-Awareness 🪞

Understanding yourself before attempting to understand the world around you.

Topics:

* What are emotions?
* Understanding emotional vocabulary.
* Identifying and recognizing emotions.
* Understanding emotional triggers.
* Recognizing behavioral patterns.
* Understanding personal strengths and weaknesses.
* Identifying cognitive biases.
* Developing self-reflection.
* Understanding the relationship between thoughts, emotions, and actions.

Learning objective: Develop the ability to recognize what you’re feeling and understand why you’re feeling it.

02. Self-Regulation 🌊

Learning to respond thoughtfully instead of reacting impulsively.

Topics:

* Emotional regulation.
* Managing anger and frustration.
* Handling anxiety and uncertainty.
* Managing disappointment.
* Impulse control.
* Emotional resilience.
* Delayed gratification.
* Developing patience.
* Managing emotional reactions during conflict.

Learning objective: Develop the ability to manage emotional responses without suppressing or denying emotions.

03. Internal Motivation 🔥

Understanding what drives human behavior and developing the ability to pursue meaningful goals.

Topics:

* Intrinsic versus extrinsic motivation.
* Developing discipline.
* Emotional resistance and procrastination.
* Building consistency.
* Understanding personal values.
* Goal orientation.
* Developing perseverance.
* Managing setbacks.
* Building long-term motivation.

Learning objective: Develop the ability to act according to meaningful goals and personal values rather than temporary emotional impulses.

04. Empathy and Social Awareness 💗

Understanding that everyone experiences the world through a different psychological and emotional perspective.

Topics:

* What is empathy?
* Cognitive versus emotional empathy.
* Active listening.
* Perspective-taking.
* Recognizing emotional cues.
* Understanding non-verbal communication.
* Emotional validation.
* Understanding social dynamics.
* Avoiding assumptions about other people’s feelings.

Learning objective: Develop the ability to understand other people’s perspectives without immediately judging them.

05. Relationship Management 🤝

Applying emotional intelligence to real human relationships.

Topics:

* Effective communication.
* Healthy boundaries.
* Conflict resolution.
* Assertiveness.
* Building trust.
* Handling disagreements.
* Managing interpersonal misunderstandings.
* Expressing emotions constructively.
* Developing meaningful relationships.
* Understanding emotional responsibility.

Learning objective: Develop the ability to build and maintain healthy relationships through emotional awareness and effective communication.

⸻

✨ 4. Core Platform Features

The platform should not merely explain concepts. It should actively involve users in developing emotional intelligence.

A. Interactive Learning Academy

Create a structured educational environment where users can learn emotional intelligence from absolute beginner level to advanced applications.

Every lesson should contain:

1. Concept introduction.
2. Simple psychological explanation.
3. Real-world examples.
4. Why the concept matters.
5. Practical applications.
6. Interactive exercises.
7. Knowledge assessment.
8. Reflection questions.

Lessons should be organized into beginner, intermediate, and advanced levels.

Users should be able to track completed lessons and continue from where they left off.

B. Emotional Intelligence Assessment

Create an interactive assessment that helps users reflect on their current emotional intelligence skills.

Assess five dimensions:

* Self-awareness.
* Self-regulation.
* Motivation.
* Empathy.
* Relationship management.

Features:

* Multiple-choice questions.
* Situational judgment questions.
* Personalized results.
* Strength identification.
* Development opportunities.
* Suggested learning paths.

Important: Present results as reflective indicators, not scientifically validated diagnoses or definitive measurements of someone’s emotional intelligence.

C. Emotion Journal ❤️

A personal space where users can record and understand their emotional experiences.

Users should be able to:

* Select their current emotion.
* Describe the situation.
* Identify possible triggers.
* Record their thoughts.
* Identify their behavioral response.
* Reflect on alternative responses.
* Track recurring emotional patterns.

Include an expressive emotion selector with animated visual elements.

Example emotions:

😊 Happiness
😔 Sadness
😡 Anger
😰 Anxiety
😌 Calmness
🥰 Affection
😕 Confusion
😨 Fear
😤 Frustration
🥹 Gratitude

The journal should help users understand patterns over time.

D. Real-Life Scenario Simulator 🎭

This should be one of the most important features of EQ.

Create interactive situations based on everyday human experiences.

Example scenarios:

Scenario 1: Being misunderstood

Someone misunderstands your intentions and accuses you of something you didn’t do.

Questions:

* What emotions might you experience?
* What would your immediate reaction be?
* How could you communicate your perspective?
* How would you avoid escalating the situation?

Scenario 2: Handling criticism

Someone criticizes your work in front of other people.

Questions:

* How would you emotionally respond?
* Would you become defensive?
* How could you distinguish constructive criticism from disrespect?
* What would a thoughtful response look like?

Scenario 3: Unreciprocated effort

You consistently invest time and effort into a friendship, but the other person rarely reciprocates.

Questions:

* What emotions might arise?
* How would you recognize your own needs?
* How could you establish healthy boundaries?
* How would you communicate your concerns?

Scenario 4: Someone else’s success

A friend achieves something you have been working towards for years.

Questions:

* Could you experience happiness and jealousy simultaneously?
* Why might comparison occur?
* How can you acknowledge your feelings without allowing them to control your behavior?

Each scenario should provide feedback based on:

* Emotional awareness.
* Self-regulation.
* Empathy.
* Communication.
* Decision-making.

Avoid presenting only one universally correct answer. Human situations often have multiple reasonable responses.

E. Emotional Pattern Analyzer

Create a visualization dashboard that helps users understand their emotional experiences over time.

Possible visualizations:

* Frequently experienced emotions.
* Weekly emotional patterns.
* Commonly identified triggers.
* Changes in emotional responses.
* Journal consistency.
* Frequently encountered situations.

Use beautiful charts and expressive visualizations.

The purpose is self-understanding, not ranking users or judging their emotions.

F. Daily EQ Challenges

Introduce small practical exercises that encourage users to apply what they learn.

Examples:

* Practice active listening during a conversation.
* Identify three emotions you experienced today.
* Pause before responding to something frustrating.
* Try understanding an argument from another person’s perspective.
* Express appreciation to someone.
* Reflect on a situation where you reacted impulsively.

Include daily completion tracking and gentle encouragement.

G. Progress and Personal Growth Dashboard

Create a dashboard that brings everything together.

Display:

* Learning progress.
* Completed lessons.
* Assessment history.
* Journal activity.
* Scenario completion.
* Daily challenges.
* Personal reflections.

Use progress indicators and encouraging messages.

The platform should emphasize consistency and personal development rather than competition.

⸻

🎨 5. Visual Design Philosophy

This is extremely important.

EQ must look and feel like a premium, modern psychological wellness application.

The interface should communicate warmth, emotional depth, calmness, intelligence, and sophistication.

Avoid generic dashboard aesthetics.

Design Direction

Theme: Dark-first, expressive, elegant, immersive.

Visual inspiration:

* Apple Health.
* Headspace.
* Linear.
* Modern meditation applications.
* Premium editorial websites.

Color Palette

Use a sophisticated dark color system.

Primary background:

* Deep midnight: #0B0B12
* Secondary background: #12121D
* Elevated cards: #191927

Accent colors:

* Soft lavender: #A78BFA
* Rose pink: #F4A7C3
* Warm coral: #FF8A8A
* Soft blue: #8AB4F8
* Mint green: #8DE0C1
* Warm cream: #F4EDE4

Text:

* Primary: #F5F3FA
* Secondary: #AAA7B8
* Muted: #777487

Use gradients sparingly to create depth.

Emotional Visual Language

The interface should feel alive.

Use:

* Floating hearts.
* Soft glowing particles.
* Animated gradient backgrounds.
* Gentle breathing animations.
* Expressive illustrations.
* Animated emotional icons.
* Organic shapes.
* Subtle glassmorphism.
* Smooth card transitions.
* Ambient lighting effects.

Hearts should be used as a recurring visual motif representing empathy, compassion, connection, and emotional growth.

Don’t put hearts everywhere. Use them purposefully.

Typography

Use modern typography.

Recommended fonts:

* Inter.
* Manrope.
* Plus Jakarta Sans.

Use large, expressive headings and comfortable body text.

Give every section sufficient breathing room.

⸻

🎬 6. Animation and Interaction Requirements

Animations are a major part of the experience.

The platform should feel responsive and delightful without becoming distracting.

Landing Page Animations

* Animated gradient background.
* Slowly floating heart particles.
* Smooth hero text entrance.
* Gentle glowing elements.
* Scroll-triggered section reveals.
* Interactive hover effects.
* Smooth transitions between sections.

Dashboard Animations

* Animated progress rings.
* Number-counting animations.
* Smooth chart transitions.
* Floating decorative elements.
* Hover elevation on cards.
* Subtle icon animations.

Emotional Interactions

When selecting an emotion:

* Animate the selected emotion.
* Introduce a subtle glow.
* Transition smoothly to the next step.

When completing a lesson:

* Display a beautiful completion animation.
* Show a small celebratory heart effect.
* Update the progress indicator.

When completing a challenge:

* Show an encouraging completion message.

Animation Libraries

Consider:

* Framer Motion / Motion for React.
* CSS animations for lightweight interactions.
* Lottie for selected expressive illustrations.
* Lucide icons for consistent iconography.

Avoid excessive animation, unnecessary movement, or performance-heavy effects.

Respect prefers-reduced-motion accessibility settings.

⸻

🖥️ 7. Application Structure

The application should have the following major sections.

1. Landing Page

Purpose: Introduce EQ and communicate its mission.

Sections:

* Hero section.
* What is emotional intelligence?
* Why emotional intelligence matters.
* Five pillars.
* Interactive feature showcase.
* How the platform works.
* Learning roadmap.
* Call to action.
* Footer.

Suggested hero heading:

“The greatest relationship you’ll ever build is the one with yourself.”

Supporting text:

“Understand your emotions, develop empathy, and learn to navigate the complexities of being human.”

CTA buttons:

* Start Your Journey.
* Explore the Science.

2. Authentication

Provide:

* Sign up.
* Login.
* Guest learning mode.

Keep authentication simple.

3. User Dashboard

Show:

* Welcome message.
* Learning progress.
* Five emotional intelligence dimensions.
* Recommended lessons.
* Daily challenge.
* Recent journal entries.
* Continue learning.

4. Learning Academy

Organize educational content into modules and lessons.

Include:

* Module navigation.
* Lesson content.
* Progress tracking.
* Interactive knowledge checks.

5. Emotion Journal

A private journaling interface with emotional selectors, reflection prompts, and history.

6. Scenario Simulator

Interactive real-world scenarios with response evaluation and educational feedback.

7. Assessments

Structured questionnaires and personal development insights.

8. Progress Dashboard

Visualize learning and reflection history.

9. Profile and Settings

Include:

* User preferences.
* Theme settings.
* Data privacy controls.
* Progress information.
* Account management.

⸻

🏗️ 8. Technology Stack

Choose technologies that make the application scalable, maintainable, and visually sophisticated.

Frontend

* React.
* TypeScript.
* Vite.
* Tailwind CSS.
* Framer Motion / Motion.
* Lucide React.
* Recharts.

Backend

Initially, keep the architecture simple.

Recommended:

* Supabase for authentication and database.
* PostgreSQL for structured data.
* Supabase Row Level Security for private user data.

Development Tools

* Git.
* GitHub.
* VS Code / OpenCode.
* npm.

Deployment

* Vercel or Netlify for frontend hosting.
* Supabase for backend services.

Do not introduce unnecessary infrastructure during the initial development stage.

⸻

📁 9. Suggested Project Architecture

Organize the project using a modular structure.

eq-emotional-intelligence/
│
├── public/
│   ├── images/
│   ├── illustrations/
│   └── icons/
│
├── src/
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── animations/
│   │   └── common/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── Dashboard/
│   │   ├── Academy/
│   │   ├── Journal/
│   │   ├── Simulator/
│   │   ├── Assessment/
│   │   ├── Progress/
│   │   └── Profile/
│   │
│   ├── features/
│   │   ├── self-awareness/
│   │   ├── self-regulation/
│   │   ├── motivation/
│   │   ├── empathy/
│   │   └── relationships/
│   │
│   ├── data/
│   │   ├── lessons/
│   │   ├── scenarios/
│   │   └── assessments/
│   │
│   ├── hooks/
│   ├── context/
│   ├── services/
│   ├── lib/
│   ├── types/
│   ├── utils/
│   ├── styles/
│   └── App.tsx
│
├── README.md
├── package.json
└── tsconfig.json

Keep educational content separate from application logic so that new lessons, scenarios, and exercises can be added without modifying the core application.

⸻

🧠 10. Educational and Scientific Foundation

EQ must be educationally credible.

Use established psychological frameworks and distinguish established findings from practical interpretations.

Recommended foundations:

Emotional Intelligence

* Daniel Goleman’s five-component framework.
* Mayer-Salovey-Caruso Ability Model.

Emotional Regulation

* James Gross’s Process Model of Emotion Regulation.

Cognitive Psychology

* Cognitive Behavioral Therapy principles.
* Cognitive distortions.
* Thought-emotion-behavior relationships.

Social Psychology

* Empathy.
* Perspective-taking.
* Theory of Mind.
* Social cognition.

Communication

* Nonviolent Communication.
* Active listening.
* Assertive communication.
* Conflict resolution.

Each educational topic should explain:

1. What is it?
2. Why does it happen?
3. How does it work psychologically?
4. How does it influence everyday life?
5. How can someone develop this skill?
6. What practical exercise can help?

Provide references to credible educational resources and research wherever possible.

EQ is an educational tool, not a replacement for psychotherapy or professional mental healthcare.

⸻

🗺️ 11. Development Roadmap

Build EQ incrementally.

Do not attempt to implement everything simultaneously.

Phase 1 — Visual Foundation

* Initialize React and TypeScript.
* Configure Tailwind CSS.
* Establish the design system.
* Create reusable components.
* Develop the landing page.
* Implement responsive layouts.
* Add animations and visual effects.

Deliverable: A polished, fully functional landing page.

Phase 2 — Learning Academy

* Develop the five learning modules.
* Create structured lessons.
* Add educational content.
* Implement lesson navigation.
* Add quizzes and knowledge checks.
* Implement learning progress.

Deliverable: A functional emotional intelligence learning platform.

Phase 3 — Interactive Experiences

* Build the emotion journal.
* Develop the scenario simulator.
* Implement daily EQ challenges.
* Add assessment functionality.
* Create interactive feedback.

Deliverable: Users can actively practice emotional intelligence.

Phase 4 — Personalization

* Implement authentication.
* Integrate Supabase.
* Store user progress.
* Save journal entries securely.
* Add personal dashboards.
* Implement assessment history.

Deliverable: A personalized learning experience.

Phase 5 — Analytics and Refinement

* Develop progress visualizations.
* Improve accessibility.
* Optimize animations.
* Improve mobile responsiveness.
* Test application performance.
* Improve educational content.
* Fix usability issues.

Deliverable: A polished, production-ready application.

⸻

🔐 12. Privacy and Ethical Considerations

Emotional journals can contain deeply personal information.

Privacy must be treated as a core feature.

Requirements:

* Journal entries must remain private.
* Users must be able to delete their data.
* Never expose personal journal entries publicly.
* Implement appropriate database access controls.
* Avoid collecting unnecessary personal information.
* Do not make psychological diagnoses.
* Do not claim to measure someone’s entire emotional intelligence through a short questionnaire.
* Avoid shaming users for their emotional experiences.
* Never imply that negative emotions are inherently bad.

Emphasize emotional acceptance alongside emotional regulation.

⸻

🚀 13. Future Possibilities

Once the foundation is complete, EQ can expand into:

* AI-assisted reflection with appropriate privacy safeguards.
* Conversational emotional intelligence practice.
* Advanced interpersonal communication simulations.
* Interactive emotional vocabulary training.
* Personalized learning recommendations.
* Group learning experiences.
* Guided mindfulness exercises.
* Emotional intelligence learning paths for students.
* Workplace communication training.
* Multilingual educational content.

These are future possibilities, not requirements for the initial release.

⸻

🤝 14. Open Source Contribution

EQ is intended to be an open-source learning platform.

Contributions can include:

* New educational modules.
* Psychological research references.
* Real-world scenarios.
* Interactive exercises.
* UI/UX improvements.
* Accessibility improvements.
* Translations.
* Bug fixes.

The goal is to create a community-driven platform that makes emotional intelligence education accessible to everyone.

⸻

❤️ 15. The Philosophy Behind EQ

We believe emotional intelligence deserves as much attention as intellectual development.

Being intelligent doesn’t automatically make someone emotionally mature.

Knowing psychology doesn’t automatically make someone empathetic.

Understanding emotions intellectually doesn’t necessarily mean knowing how to navigate them in real life.

Emotional intelligence develops through awareness, practice, reflection, and experience.

EQ exists to help people develop that ability.

Understand your mind. Respect your emotions. Understand others. Build meaningful connections.

⸻

<p align="center">
  <b>EQ — The Emotional Intelligence Lab</b>
  <br/>
  <i>Becoming a better human being is a lifelong practice.</i>
  <br/><br/>
  Made with ❤️ for humanity.
</p>

⸻

🛠️ Instructions specifically for OpenCode

I’d give OpenCode the following additional instructions alongside the README. This is important because otherwise it might build something that technically works but looks like a generic dashboard.

OPENCode — MASTER DEVELOPMENT INSTRUCTIONS

You are building EQ — The Emotional Intelligence Lab.

Treat the README.md as the primary product specification.

Your responsibilities

1. Understand the complete project vision before implementing features.
2. Build a visually sophisticated, production-quality interface.
3. Follow the specified design system consistently.
4. Implement reusable and maintainable components.
5. Make all interactive elements functional.
6. Ensure responsive behavior across desktop, tablet, and mobile.
7. Keep educational content separate from UI components.
8. Prioritize accessibility and performance.

VISUAL QUALITY REQUIREMENTS

The visual experience is a major priority.

Do not create a generic SaaS dashboard.

I want:

* A beautiful dark-first interface.
* Rich visual hierarchy.
* Expressive typography.
* Atmospheric gradients.
* Animated hearts and organic shapes.
* Smooth page transitions.
* Subtle glowing elements.
* Beautifully designed cards.
* Interactive emotional visualizations.
* Sophisticated loading and completion animations.

The interface should feel emotionally expressive, welcoming, and premium.

Use animation intentionally. Avoid excessive visual clutter.

DEVELOPMENT RULES

* Build reusable components.
* Use TypeScript properly.
* Avoid unnecessary dependencies.
* Keep the project modular.
* Use meaningful component and variable names.
* Do not leave non-functional buttons.
* Do not use placeholder text for important educational content.
* Do not hardcode user data into the UI.
* Handle loading, empty, and error states.
* Add appropriate form validation.
* Maintain accessibility standards.

IMPLEMENTATION STRATEGY

Work in phases.

First, inspect the existing repository and understand its current structure.

Then:

PHASE 1:
Build the design system, navigation, landing page, and animations.

PHASE 2:
Build the learning academy and educational modules.

PHASE 3:
Build the emotion journal, scenario simulator, and assessments.

PHASE 4:
Integrate authentication, database, and personal progress tracking.

PHASE 5:
Polish, test, optimize, and document the application.

After completing each phase:

* Run the application.
* Check for errors.
* Test interactions.
* Verify responsive layouts.
* Fix visual inconsistencies.
* Update the README if the implementation changes.

Do not rush through the phases.

Do not build the entire application as one enormous component.

Do not sacrifice visual quality for implementation speed.

MOST IMPORTANT

Build an experience that makes people WANT to learn about themselves.

When someone opens EQ, it should feel like entering a calm, intelligent, emotionally expressive environment.

Every interaction should reinforce the central philosophy:

“Understanding yourself is the beginning of understanding humanity.”

⸻

My recommendation before you start

There are three things I’d particularly emphasize:

1. Make the landing page extraordinary.

The landing page is the first emotional interaction a visitor has with your project. I would invest heavily in its typography, animations, illustrations, and storytelling.

2. Make the educational content genuinely deep.

Someone should be able to learn what emotional regulation is, understand the psychology behind it, recognize it in everyday situations, and practice it. That’s what separates EQ from a motivational website.

3. Make the Scenario Simulator your signature feature.

I genuinely think this could become the most interesting part of the entire application. People shouldn’t just read about empathy; they should practice understanding perspectives. They shouldn’t just read about self-regulation; they should practice responding to difficult situations.

One final thought: Build EQ around the idea that emotional intelligence isn’t about becoming emotionless, agreeable, or perpetually happy. It’s about becoming capable of experiencing the full range of human emotions while responding with awareness, empathy, and integrity.

That’s a much more meaningful mission than simply teaching people to control their feelings. ❤️
