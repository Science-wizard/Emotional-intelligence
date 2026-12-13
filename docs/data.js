/* EQ — educational content, kept separate from application logic (README §9).
   Edit lessons, scenarios, assessment questions and challenges here. */
window.EQ_DATA = {

  emotions: [
    { name: "Happiness", emoji: "😊", color: "#E9A13B", note: "Something meaningful or pleasant is happening. Savour it — notice what made it possible." },
    { name: "Sadness",   emoji: "😔", color: "#8AB4F8", note: "A loss or unmet need. Grief and sadness ask for care, rest, and usually someone kind nearby." },
    { name: "Anger",     emoji: "😡", color: "#E2604D", note: "A boundary may feel crossed or a value threatened. Anger carries information — listen before acting." },
    { name: "Anxiety",   emoji: "😰", color: "#A78BFA", note: "Your mind is simulating future threats. Name the specific worry; vague dread shrinks when it gets precise." },
    { name: "Calmness",  emoji: "😌", color: "#8DE0C1", note: "Your nervous system feels safe enough. This is a good moment to reflect, learn, or connect." },
    { name: "Affection", emoji: "🥰", color: "#F4A7C3", note: "Closeness feels possible. Let the people you care about know — don't just feel it silently." },
    { name: "Confusion", emoji: "😕", color: "#D9C27A", note: "You lack information or two signals conflict. Curiosity is the skill here, not speed." },
    { name: "Fear",      emoji: "😨", color: "#7FB3B0", note: "A real or imagined threat. Ask: is this danger present now, or a possibility I'm rehearsing?" },
    { name: "Frustration", emoji: "😤", color: "#E88A5A", note: "Effort is meeting resistance. Frustration often points to a blocked goal or an unspoken need." },
    { name: "Gratitude", emoji: "🥹", color: "#E4B7D4", note: "You received something that matters. Expressing it strengthens the bond and your own attention." }
  ],

  lessons: [
    {
      id: "self-awareness", num: "01", title: "Self-Awareness", glyph: "🪞",
      tagline: "Understanding yourself before attempting to understand the world around you.",
      level: "Beginner", minutes: 8, accent: "lavender",
      objective: "Recognise what you are feeling in the moment — and understand why.",
      intro: "Self-awareness is the ability to notice your emotions, thoughts, and body signals as they happen, and to understand how they influence your behaviour. It is the foundation every other emotional skill is built on: you cannot regulate, communicate, or empathise with a feeling you have not yet noticed.",
      psychology: "Emotions are fast, bodily evaluations of a situation. Research on emotion granularity (Lisa Feldman Barrett's work) shows that people who can label feelings precisely — 'disappointed and a little embarrassed' rather than just 'bad' — regulate them more effectively and recover faster. Naming is not labelling for its own sake; it gives the thinking brain usable information.",
      exampleTitle: "A real moment",
      example: "Your manager replies 'fine.' to your message. Before self-awareness training, the day feels ruined and you draft a defensive reply. With it, you notice: tight chest, heat, the thought 'she's angry at me'. You name it — hurt, and a little fear. The feeling may be real, but the story about her may not be. You wait, then ask a clarifying question instead of reacting to a story.",
      matters: ["You catch reactions earlier, while you still have a choice", "Patterns in triggers become visible — and therefore changeable", "Your thoughts, feelings and actions stop feeling like one tangled thing", "Other people's behaviour stops being read through an unexamined mood"],
      topics: ["What emotions are", "Emotional vocabulary", "Triggers & body signals", "Thought–emotion–behaviour link", "Cognitive biases", "Self-reflection"],
      practice: ["Three times today, pause and name the exact feeling ('irritated, mostly tired')", "Note one body signal that comes with it (jaw, shoulders, stomach)", "Ask: what just happened, and what did I make it mean?"],
      reflection: "When did you last feel strong emotion and only understand it hours later? What was the first body signal you missed?",
      quiz: [
        { q: "In emotion research, 'emotion granularity' means…", options: ["Feeling emotions very intensely", "Distinguishing precisely between similar feelings, like envy vs. jealousy", "Having many mood swings"], answer: 1, explain: "Granularity is precision of labelling. 'I feel bad' gives little to work with; 'ashamed and overlooked' points to different needs and responses." },
        { q: "Which is the first visible sign of an emotion, usually?", options: ["A spoken explanation", "A thought about the past", "A body signal — tension, heat, breath change"], answer: 2, explain: "The body reacts within milliseconds. Learning your personal signals is how awareness happens in real time, not in hindsight." }
      ]
    },
    {
      id: "self-regulation", num: "02", title: "Self-Regulation", glyph: "🌊",
      tagline: "Learning to respond thoughtfully instead of reacting impulsively.",
      level: "Beginner → Intermediate", minutes: 10, accent: "blue",
      objective: "Manage emotional responses without suppressing or denying them.",
      intro: "Self-regulation is not becoming emotionless, agreeable, or perpetually calm. It is the capacity to feel fully — anger, grief, excitement — while choosing behaviour that serves your values rather than your first impulse. The feeling is welcome; the reaction is chosen.",
      psychology: "James Gross's process model of emotion regulation shows we can shape emotions at several points: choosing situations, modifying them, shifting attention, changing how we interpret events (reappraisal), and finally modulating the response. Reappraisal — deliberately re-reading a situation — is one of the most effective and healthiest strategies research identifies, far healthier than pure suppression, which tends to increase physiological stress.",
      exampleTitle: "A real moment",
      example: "A colleague takes credit for your idea in a meeting. Impulse: interrupt with heat, or swallow it and seethe for a week. Regulated response: you feel the anger (allowed), breathe (physiology first), then reappraise — 'he may not have noticed; the record can be set calmly afterwards' — and in the meeting say, 'Building on the approach I sketched yesterday…' You protect both your work and the relationship.",
      matters: ["Impulses you later regret become rarer", "Conflict becomes discussion instead of damage", "You model steadiness that others trust under pressure", "Delayed gratification and patience become practical, not moralising"],
      topics: ["Emotional regulation", "Managing anger & anxiety", "Impulse control", "Resilience", "Patience & delayed gratification", "Reactions during conflict"],
      practice: ["Name the emotion silently before responding ('anger, 7/10')", "Exhale slowly for 6 seconds — a longer out-breath genuinely down-shifts arousal", "Ask: what response would I endorse tomorrow morning?"],
      reflection: "Think of a recent reaction you regret. At which point in Gross's chain — situation, attention, interpretation, response — could you most realistically have intervened?",
      quiz: [
        { q: "According to Gross's model, which is generally healthier than suppressing an emotion?", options: ["Reappraising the situation — deliberately re-reading what it means", "Leaving the building every time", "Deciding never to feel anger"], answer: 0, explain: "Reappraisal changes the emotional trajectory early, with lower physiological cost. Suppression hides the surface while stress continues underneath." },
        { q: "Self-regulation means…", options: ["Never feeling strong emotions", "Feeling emotions while choosing behaviour deliberately", "Always staying agreeable"], answer: 1, explain: "Regulation is about response choice, not emotional flatness. The anger can be fully present; what you do with it is the skill." }
      ]
    },
    {
      id: "motivation", num: "03", title: "Internal Motivation", glyph: "🔥",
      tagline: "Understanding what drives behaviour — and pursuing meaningful goals through resistance.",
      level: "Intermediate", minutes: 9, accent: "coral",
      objective: "Act from meaningful goals and personal values rather than temporary impulses.",
      intro: "Motivation is the emotional engine of behaviour. Intrinsic motivation — doing something because it is inherently meaningful or satisfying — sustains effort far longer than rewards, praise, or fear. Internal motivation is what carries you through the unglamorous middle of any worthwhile goal.",
      psychology: "Self-Determination Theory (Deci & Ryan) identifies three basic psychological needs: autonomy (choice), competence (effectiveness), and relatedness (connection). Goals aligned with these needs produce durable motivation; goals pursued only for image or approval tend to collapse or curdle into resentment. Procrastination, in this view, is usually an emotion-regulation problem — avoiding the discomfort a task evokes — not a character flaw.",
      exampleTitle: "A real moment",
      example: "You resolved to exercise 'to look better before the holiday' — extrinsic, image-based. Three weeks in, motivation dies. Reframed intrinsically — 'I run because I think clearly afterwards and feel like myself' — the same habit survives busy weeks, because the reward is inside the activity itself, not weeks away.",
      matters: ["Consistency stops depending on mood", "Setbacks become information rather than verdicts", "Goals reflect your values instead of an audience", "Perseverance grows without burnout's usual price"],
      topics: ["Intrinsic vs. extrinsic motivation", "Values & goal orientation", "Procrastination as avoidance", "Discipline & consistency", "Perseverance through setbacks"],
      practice: ["Rewrite one current goal in intrinsic terms: what does doing this give me, directly?", "Shrink the next step until resistance disappears (10 minutes, not 2 hours)", "Track process ('showed up') not just outcomes"],
      reflection: "Which of your current goals is truly yours — and which are you pursuing for an imagined audience?",
      quiz: [
        { q: "Self-Determination Theory says durable motivation rests on…", options: ["Bigger rewards", "Autonomy, competence, and relatedness", "Stricter deadlines"], answer: 1, explain: "When people feel choice, effectiveness, and connection, motivation sustains itself. Rewards can support, but rarely replace, these needs." },
        { q: "From an EQ perspective, procrastination is usually…", options: ["Laziness", "A discipline problem only", "Avoiding the discomfort a task evokes — an emotion-regulation issue"], answer: 2, explain: "We avoid feelings, not tasks. Working with the emotion — shrinking the step, reappraising the task — works better than self-attack." }
      ]
    },
    {
      id: "empathy", num: "04", title: "Empathy & Social Awareness", glyph: "💗",
      tagline: "Understanding that everyone experiences the world through a different emotional perspective.",
      level: "Intermediate → Advanced", minutes: 10, accent: "rose",
      objective: "Understand others' perspectives without immediately judging them.",
      intro: "Empathy is the capacity to understand and share what another person is experiencing — cognitively (grasping their viewpoint) and emotionally (feeling with them). Social awareness extends this: reading emotional cues, non-verbal signals, and group dynamics accurately, without projecting your own feelings onto others.",
      psychology: "Perspective-taking engages what psychologists call the Theory of Mind — our ability to model that others have beliefs and feelings different from our own. Crucially, empathy is not automatic agreement or absorption: feeling everyone's emotions without boundaries leads to empathic distress and burnout. Mature empathy pairs understanding with a stable sense of where you end and they begin.",
      exampleTitle: "A real moment",
      example: "Your friend cancels plans for the third time. Without empathy-work: 'She doesn't care.' With it: you notice her shorter replies, remember she mentioned work pressure, and ask, 'You've seemed stretched — is everything okay?' She opens up about a family illness. The same cancelled dinner, read through a second perspective, becomes care instead of grievance.",
      matters: ["Fewer conflicts built on misread intentions", "People feel genuinely heard — the strongest trust-builder there is", "Validation de-escalates emotions that argument would inflame", "Assumptions about others' feelings get replaced by curiosity"],
      topics: ["Cognitive vs. emotional empathy", "Active listening", "Perspective-taking", "Non-verbal cues", "Emotional validation", "Avoiding assumptions"],
      practice: ["In one conversation today, listen only to understand — aim to summarise their feeling back to them", "When you judge someone, generate two other possible explanations for their behaviour", "Notice one non-verbal cue (posture, pace, pauses) before the words"],
      reflection: "Who in your life feels least understood by you right now? What might the world look like from inside their week?",
      quiz: [
        { q: "Cognitive empathy is…", options: ["Feeling exactly what another feels", "Understanding another's perspective and viewpoint", "Agreeing with them"], answer: 1, explain: "Cognitive empathy is perspective grasp; emotional empathy is feeling-with. Healthy empathy usually needs both — plus boundaries so it doesn't become distress." },
        { q: "The most reliable way to check what someone feels is…", options: ["Trusting your first impression", "Asking and listening, rather than assuming", "Watching only their words"], answer: 1, explain: "Assumptions are where empathy fails. Curious questions and active listening verify what projection would otherwise invent." }
      ]
    },
    {
      id: "relationships", num: "05", title: "Relationship Management", glyph: "🤝",
      tagline: "Applying emotional intelligence to real human relationships.",
      level: "Advanced", minutes: 11, accent: "sage",
      objective: "Build and maintain healthy relationships through awareness and effective communication.",
      intro: "Relationship management is where the other four pillars become visible to other people. It includes effective communication, healthy boundaries, assertiveness, conflict resolution, and trust-building — expressing emotions constructively instead of concealing them until they detonate.",
      psychology: "Nonviolent Communication (Marshall Rosenberg) offers a practical grammar: observation without evaluation, feeling, need, and request. 'You never listen' (evaluation + global claim) invites defence; 'When the message goes unanswered for a day (observation), I feel anxious (feeling) because I need reliability (need) — could you confirm you've seen it? (request)' gives the other person something workable. Assertiveness research shows this combination protects both honesty and connection.",
      exampleTitle: "A real moment",
      example: "A friend habitually arrives 45 minutes late. Suppressed version: resentment grows silently until an explosion over something small. Managed version: 'I notice we start late most times we meet (observation). I feel frustrated (feeling), honestly because our time together matters to me (need). Could we set the real start time as fifteen past? (request)' The friendship gets honesty — and keeps its warmth.",
      matters: ["Disagreements become solvable instead of personal", "Boundaries stated early prevent resentment later", "Trust grows from predictability and repair, not perfection", "You take emotional responsibility without carrying others' for them"],
      topics: ["Effective communication", "Healthy boundaries", "Conflict resolution", "Assertiveness", "Building & repairing trust", "Expressing emotions constructively"],
      practice: ["Use observation–feeling–need–request once this week, in low stakes", "State one small boundary early, kindly and clearly", "After any friction, attempt one repair: name it, own your part, reconnect"],
      reflection: "Where in an important relationship are you currently choosing silence over clarity? What are you afraid clarity would cost — and what is silence costing?",
      quiz: [
        { q: "In Nonviolent Communication, a request differs from a demand because…", options: ["It is quieter", "It allows a genuine 'no' without punishment", "It uses fewer words"], answer: 1, explain: "A request invites; a demand coerces. The freedom to decline is what keeps communication connecting rather than controlling." },
        { q: "Trust in relationships is built most reliably by…", options: ["Never disagreeing", "Predictability, honesty, and repairing ruptures", "Always being available"], answer: 1, explain: "Research on repair consistently shows that acknowledging and mending friction builds more trust than an absence of friction ever does." }
      ]
    }
  ],

  scenarios: [
    {
      id: "misunderstood", title: "Being Misunderstood", glyph: "🎭",
      subtitle: "Someone accuses you of something you didn't do.",
      situation: "At work, a colleague stops you in the corridor, voice tight: 'I heard you told the team my section was the reason we're behind. That's not fair — and it's not true.' Heads turn. You did mention a delay in stand-up, but you never blamed her.",
      person: "Priya, your colleague",
      steps: [
        { prompt: "Your chest tightens. What do you sense is happening inside you first?",
          choices: [
            { text: "Heat and indignation — 'How dare she. I'll set the record straight right now.'", feedback: "Intense, honest — and fast. Strong emotion first is human; the skill is noticing it before it starts speaking for you.", scores: { awareness: 2, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "Hurt, mostly. And embarrassment at the audience. I go quiet for a second to name it.", feedback: "Precise labelling ('hurt + embarrassment') under pressure is real self-awareness — and it buys your thinking brain a breath.", scores: { awareness: 3, regulation: 2, empathy: 0, communication: 0, decision: 1 } },
            { text: "Nothing much — I freeze and just want out of the corridor.", feedback: "Freezing is a normal stress response, not a failure. Noticing 'I want to escape' is already useful data.", scores: { awareness: 1, regulation: 1, empathy: 0, communication: 0, decision: 0 } }
          ] },
        { prompt: "Priya is waiting. How do you respond in the moment?",
          choices: [
            { text: "'That's ridiculous, I never said that.' (louder than intended)", feedback: "Factually defensible, relationally costly. Volume turns a misunderstanding into a public contest — and she hears attack, not information.", scores: { awareness: 0, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "'I can hear this landed badly — that's not what I meant. Can we sit down for two minutes and untangle it?'", feedback: "Acknowledges her feeling without conceding a falsehood, and moves the conversation somewhere private. Regulation + empathy working together.", scores: { awareness: 2, regulation: 3, empathy: 3, communication: 3, decision: 2 } },
            { text: "Say nothing now; message her later once I've cooled down.", feedback: "Delaying to regulate is wise — but silence now can read as avoidance. A brief bridge ('I'll message you properly in an hour') protects both.", scores: { awareness: 2, regulation: 2, empathy: 1, communication: 1, decision: 1 } }
          ] },
        { prompt: "Sitting down together, you clarify what you actually said. What closes this well?",
          choices: [
            { text: "'See? I was right all along.' and leave the point standing.", feedback: "Winning the fact, losing the colleague. Being right is a thin victory when the relationship carries the cost.", scores: { awareness: 0, regulation: 1, empathy: 0, communication: 0, decision: 0 } },
            { text: "'I'm sorry my words could be heard that way. Next time I'll flag delays without naming sections in the open meeting.'", feedback: "Owns your contribution without accepting blame for hers — the mature middle. It also prevents the sequel.", scores: { awareness: 2, regulation: 2, empathy: 3, communication: 3, decision: 3 } },
            { text: "Agree to everything just to end the discomfort.", feedback: "Peace bought with self-erasure doesn't last; resentment quietly accrues interest. Kindness and honesty can coexist.", scores: { awareness: 1, regulation: 1, empathy: 1, communication: 0, decision: 0 } }
          ] }
      ],
      debrief: "Notice there was no single 'correct' script — but every path that worked combined three moves: name your feeling, hear hers, then solve the actual problem. Being misunderstood is painful partly because it threatens belonging. The EQ skill is protecting both truth and connection at once."
    },
    {
      id: "criticism", title: "Handling Criticism", glyph: "🪞",
      subtitle: "Your work is criticised in front of other people.",
      situation: "In a team review, your manager says, in front of six colleagues: 'This draft is sloppy. Honestly, I expected better.' The room goes quiet. Your work took two evenings; there are real flaws in it — and there were also unreasonable constraints you were given.",
      person: "Your manager",
      steps: [
        { prompt: "The words land. What's your first inner weather?",
          choices: [
            { text: "Shame, hot and total — 'Everyone now knows I'm not good enough.'", feedback: "Shame collapses identity ('I am bad') where guilt stays behavioural ('this draft has flaws'). Noticing shame specifically matters — it distorts everything after it.", scores: { awareness: 3, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "Defensiveness — 'He has no idea what constraints I had.'", feedback: "Defence often guards something tender underneath — effort, pride, fear. The guard is understandable; letting it speak first is the risk.", scores: { awareness: 1, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "Curiosity mixed with sting — 'Part of that may be true. Which parts?'", feedback: "Both feelings at once — that's granularity. Curiosity doesn't erase the sting; it gives the sting somewhere useful to go.", scores: { awareness: 3, regulation: 2, empathy: 0, communication: 1, decision: 2 } }
          ] },
        { prompt: "You have the microphone for ten seconds. What do you say?",
          choices: [
            { text: "'Well, given the timeline I was handed…' (explaining, in front of everyone)", feedback: "Context may be true, but in this moment it sounds like excuse — and the audience hears evasion. Timing is a communication skill in itself.", scores: { awareness: 1, regulation: 1, empathy: 0, communication: 0, decision: 0 } },
            { text: "'Fair points on the structure. I'd like to go through them properly after this — could we take fifteen minutes?'", feedback: "Receives without grovelling, defers detail without dodging, and protects dignity — yours and his. Textbook regulated response.", scores: { awareness: 2, regulation: 3, empathy: 2, communication: 3, decision: 3 } },
            { text: "Silence. Nod once. Say nothing for the rest of the meeting.", feedback: "Dignified restraint is real regulation — but total silence can read as agreement with a harsher verdict than intended, including to yourself.", scores: { awareness: 1, regulation: 2, empathy: 0, communication: 0, decision: 1 } }
          ] },
        { prompt: "Alone with him afterwards, it turns out one criticism is fair, one is based on a brief you never received. Now?",
          choices: [
            { text: "Accept the fair point fully; calmly surface the missing brief with the document attached.", feedback: "Exactly the separation the mission requires: constructive criticism absorbed, inaccurate criticism corrected — with evidence, not heat.", scores: { awareness: 3, regulation: 3, empathy: 1, communication: 3, decision: 3 } },
            { text: "Apologise for everything, including the thing that wasn't yours.", feedback: "Over-apology feels safe but trains the relationship wrongly — you'll be handed the next brief-that-never-was too.", scores: { awareness: 0, regulation: 1, empathy: 1, communication: 0, decision: 0 } },
            { text: "Bring up everything — the timeline, the tone, last month's review.", feedback: "All possibly true, all at once = a counterattack. One honest issue lands; five become a war.", scores: { awareness: 1, regulation: 0, empathy: 0, communication: 0, decision: 0 } }
          ] }
      ],
      debrief: "Constructive criticism and disrespect can arrive in the same sentence. The EQ move isn't absorbing everything or rejecting everything — it's sorting, in public with grace and in private with precision. Distinguish the message, the manner, and the missing facts. They need three different responses."
    },
    {
      id: "unreciprocated", title: "Unreciprocated Effort", glyph: "🌱",
      subtitle: "You invest in a friendship that rarely comes back.",
      situation: "For a year you've been the planner, the driver, the one who checks in. When your grandfather was ill, she didn't call. Your birthday passed with a react emoji. You value this friendship — and something in you is quietly keeping score.",
      person: "Maya, your friend",
      steps: [
        { prompt: "Keeping score feels uncomfortable to admit. What do you do with that feeling?",
          choices: [
            { text: "Push it down. 'Good friends don't keep score — I should just be nicer.'", feedback: "Suppression dressed as virtue. Needs denied don't disappear; they return as resentment or numb withdrawal.", scores: { awareness: 0, regulation: 0, empathy: 1, communication: 0, decision: 0 } },
            { text: "Name it honestly: 'Part of me feels used and sad — and part of me loves her. Both are true.'", feedback: "Holding two truths at once is emotional maturity. The scorekeeping feeling becomes information: a need for reciprocity is signalling.", scores: { awareness: 3, regulation: 2, empathy: 1, communication: 1, decision: 2 } },
            { text: "Start matching her energy withdraw-for-withdraw, without saying why.", feedback: "Silent coldness is a message she likely won't decode — and it punishes without informing. Withdrawal needs words beside it.", scores: { awareness: 1, regulation: 0, empathy: 0, communication: 0, decision: 0 } }
          ] },
        { prompt: "Before talking to her, what would perspective-taking suggest?",
          choices: [
            { text: "Nothing — her behaviour is the problem, full stop.", feedback: "A single-story reading. Sometimes accurate — but minds that generate alternatives make better decisions than minds that don't.", scores: { awareness: 0, regulation: 1, empathy: 0, communication: 0, decision: 0 } },
            { text: "Consider: depression, a hard season, different love languages — she may show care by showing up in crises, not calendars.", feedback: "Generating alternatives isn't excusing; it's investigating. Her grandmother-illness silence still counts — but context shapes the conversation.", scores: { awareness: 2, regulation: 1, empathy: 3, communication: 1, decision: 2 } },
            { text: "Ask a mutual friend what her deal is.", feedback: "Triangulation feels like research but usually produces rumour. The person in the relationship is the source.", scores: { awareness: 0, regulation: 1, empathy: 0, communication: 0, decision: 0 } }
          ] },
        { prompt: "You talk with her. Which framing honours both honesty and the friendship?",
          choices: [
            { text: "'You never reciprocate. I give and give and get nothing.'", feedback: "Global 'never' claims trigger defence and counter-examples. The needs underneath are valid; the framing buries them.", scores: { awareness: 1, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "'I notice I usually initiate, and I feel a bit lonely in the friendship. I'd love us to meet halfway — even a text sometimes would mean a lot.'", feedback: "Observation, feeling, need, request — no trial, no verdict. She can respond to something concrete instead of defending her character.", scores: { awareness: 2, regulation: 3, empathy: 3, communication: 3, decision: 3 } },
            { text: "Say nothing, but quietly lower your investment to match hers.", feedback: "Boundaries are legitimate — quietly shrinking a friendship without a word is avoidance wearing boundary's clothes.", scores: { awareness: 1, regulation: 1, empathy: 0, communication: 0, decision: 1 } }
          ] }
      ],
      debrief: "Healthy boundaries aren't walls built in silence; they're needs spoken while the relationship still matters. And reciprocity isn't accounting — it's a signal about whether care flows both ways. If she hears the request and nothing changes, that too is information, and adjusting your investment then becomes wisdom rather than coldness."
    },
    {
      id: "others-success", title: "Someone Else's Success", glyph: "☀️",
      subtitle: "A friend achieves what you've worked toward for years.",
      situation: "Your close friend just got the residency / the funding / the offer — the one you've pursued for three years. She texts you, thrilled, asking to celebrate. You are delighted for her. And, in the same breath, something in your chest aches.",
      person: "Your friend, on the phone",
      steps: [
        { prompt: "Happy and aching at once. How do you read that mix?",
          choices: [
            { text: "'A good friend should only feel joy. Something's wrong with me.'", feedback: "Shame about a normal feeling. Mixed emotions — psychologists call it emotional ambivalence — are not a character defect; they're data.", scores: { awareness: 1, regulation: 0, empathy: 2, communication: 0, decision: 0 } },
            { text: "'Both are real: genuine happiness for her, and grief for my own timeline. I can feel both without acting from either.'", feedback: "This is the whole lesson in one sentence. Acknowledged envy loses its power to leak out sideways; denied envy doesn't.", scores: { awareness: 3, regulation: 3, empathy: 2, communication: 1, decision: 2 } },
            { text: "Push down the ache, perform pure joy, change the subject to anything else.", feedback: "Performance exhausts and often leaks as coolness later. She deserved your real joy — which you have; it's just not alone in there.", scores: { awareness: 0, regulation: 1, empathy: 1, communication: 0, decision: 0 } }
          ] },
        { prompt: "On the call, what does she actually need from you?",
          choices: [
            { text: "My unqualified enthusiasm. Her moment isn't about my timeline.", feedback: "Generous and true — as far as it goes. Letting her have her moment isn't dishonesty when the joy is real; it's proportion.", scores: { awareness: 2, regulation: 2, empathy: 3, communication: 3, decision: 2 } },
            { text: "Honesty about my envy, right now, so I'm not fake.", feedback: "Timing matters. Her triumph call is not the venue for your grief — that conversation belongs with someone safe, later, or on paper.", scores: { awareness: 1, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "A quick congratulations and an early exit — I'm too raw today.", feedback: "Brief honesty beats performed warmth, but a flat exit on her biggest news may be remembered long after your ache fades.", scores: { awareness: 2, regulation: 1, empathy: 0, communication: 1, decision: 1 } }
          ] },
        { prompt: "That evening, the ache is still there. The wisest use of it?",
          choices: [
            { text: "Tell yourself to 'work harder' and redouble everything tonight.", feedback: "Envy converted straight into grinding often misses its message: grief about time, fear about worth. Information first, plans second.", scores: { awareness: 1, regulation: 0, empathy: 0, communication: 0, decision: 0 } },
            { text: "Journal it: what exactly did I want — the role, or the recognition? What part of her path is actually usable by me?", feedback: "Comparison, examined closely, separates signal (a real desire, a learnable route) from noise (a verdict on your worth). That's conversion done properly.", scores: { awareness: 3, regulation: 2, empathy: 1, communication: 0, decision: 3 } },
            { text: "Avoid her for a while until it passes.", feedback: "Distance cools the ache but taxes the friendship with a silence she won't understand — and may read as the jealousy you feared.", scores: { awareness: 0, regulation: 1, empathy: 0, communication: 0, decision: 0 } }
          ] }
      ],
      debrief: "Comparison is ancient wiring meeting modern feeds — it will happen. EQ isn't preventing envy; it's metabolising it: feel it without obeying it, celebrate her fully in her moment, then take yours privately and honestly. The friendships that survive success are built exactly here, in moments like this."
    }
  ],

  assessment: [
    { pillar: 0, text: "When a strong emotion hits, I can usually name exactly what I'm feeling (e.g., 'ashamed and overlooked,' not just 'bad')." },
    { pillar: 0, text: "I notice my body's early signals — tight jaw, shallow breath — before my emotions spill over." },
    { pillar: 0, text: "I can usually explain why I'm upset, not just that I am." },
    { pillar: 1, text: "Before responding in a conflict, I pause long enough to choose my words rather than react." },
    { pillar: 1, text: "When I'm angry or anxious, I have ways to settle myself that actually work for me." },
    { pillar: 1, text: "I can sit with a difficult feeling without either exploding or completely shutting down." },
    { pillar: 2, text: "I pursue goals because they matter to me, not mainly for approval or rewards." },
    { pillar: 2, text: "When motivation dips, I can reconnect with why I started." },
    { pillar: 2, text: "I keep showing up for important things even when I don't feel like it." },
    { pillar: 3, text: "In conversations, I listen to understand — and can summarise how the other person feels." },
    { pillar: 3, text: "Before judging someone, I genuinely try to see the situation from their side." },
    { pillar: 3, text: "I notice shifts in other people's mood or body language during a conversation." },
    { pillar: 4, text: "I can express disagreement or a need without attacking, apologising excessively, or going silent." },
    { pillar: 4, text: "When there's friction in an important relationship, I address it rather than letting resentment build." },
    { pillar: 4, text: "I can state a boundary kindly and clearly before I'm already overwhelmed." }
  ],
  pillarNames: ["Self-Awareness", "Self-Regulation", "Internal Motivation", "Empathy & Social Awareness", "Relationship Management"],
  pillarTips: [
    "Start with granularity: three times a day, trade 'fine/bad' for a precise pair of feeling words. Precision is trainable — and it quietly upgrades every other pillar.",
    "Build one reliable down-shift (slow exhale, walk, cold water on the face) and rehearse it in calm moments, so it's available in hard ones. Regulation is a reflex you install early.",
    "Rewrite one goal in intrinsic terms — what doing it gives you directly, today — and shrink the next step until resistance disappears.",
    "Practise the summarise-back move: 'So what stung most was…' People soften when they feel accurately heard. Curiosity before verdicts.",
    "Use observation → feeling → need → request once this week, on something small. Clarity spoken early is kindness; silence is rarely neutral."
  ],

  challenges: [
    "Practice active listening in one conversation: summarise the feeling back before responding.",
    "Name three distinct emotions you experienced today — precisely, not just 'good' or 'bad.'",
    "Pause before answering something frustrating. One slow exhale. Then choose.",
    "Argue one side of a disagreement entirely from the other person's perspective.",
    "Express specific appreciation to someone: name exactly what they did and what it meant.",
    "Recall a moment you reacted impulsively. Replay it and choose a different third move.",
    "Notice one body signal of stress today — and respond to it before it grows.",
    "Validate someone's feeling before offering any solution: 'That makes sense because…'",
    "State one small, kind boundary you've been postponing.",
    "Write down what a close friend might be carrying that they haven't said aloud."
  ]
};
