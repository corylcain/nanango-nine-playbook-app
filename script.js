// Colour mapping for strategy categories used to style cards and detail borders.
const categoryColors = {
  'Lesson Structure': '#4a90e2',
  'Checking for Understanding': '#9c27b0',
  'Academic Ethos / Ratio': '#009688',
  'Ratio / Questioning': '#ff9800',
  'Ratio / Discussion': '#f44336',
  'High Academic Expectations': '#3f51b5',
  'Assessment / Checking for Understanding': '#795548',
  'Classroom Culture / Building Character': '#607d8b'
};

// Embedded playbook data
const strategies = [
  {
    "name": "Do Now",
    "category": "Lesson Structure",
    "in_one_sentence": "Start class with a short, rigorous task that students complete independently without instruction to activate prior knowledge and focus attention.",
    "purpose": "To ground students in past material or prerequisite knowledge and get them thinking before the lesson begins, ensuring immediate engagement.",
    "teacher_actions": "Prepare 3\u20135 rigorous questions aligned to prior learning; circulate and mark responses; pull a close exemplar; review only common errors; guide turn-and-talk and cold call.",
    "student_actions": "Complete the Do Now silently and independently; show their thinking; discuss errors with peers; correct and learn from mistakes.",
    "evidence": "In the Do Now routine, students silently complete 3\u20135 questions from rigorous sources while the teacher circulates with an answer key, marking correct/incorrect, pulling a close exemplar, and prompting turn-and-talk followed by cold calling to correct misconceptions\u3010585830697439298\u2020L100-L117\u3011.",
    "checklist": [
      "Prepare 3\u20135 rigorous Do Now questions aligned to prior learning or misconceptions.",
      "Provide space for students to show their thinking.",
      "Students work silently and independently while the teacher circulates and marks responses.",
      "Select and project a close exemplar response; ask, \u201cWhat is missing to get to the correct answer?\u201d",
      "Prompt students to turn and talk to process errors; then cold call to surface thinking.",
      "Review only the questions most students missed; connect the Do Now to the lesson objective."
    ]
  },
  {
    "name": "Targeted Questioning",
    "category": "Checking for Understanding",
    "in_one_sentence": "Ask a quick series of carefully chosen, open\u2011ended questions directed at a strategic sample of the class to collect data on understanding.",
    "purpose": "To quickly gauge student understanding, surface misconceptions, and adjust instruction in real time.",
    "teacher_actions": "Plan 3\u20135 open\u2011ended questions; pose them to a range of students; provide wait time; collect and use responses to inform instruction.",
    "student_actions": "Listen carefully; think before answering; articulate reasoning; learn from peers\u2019 responses.",
    "evidence": "Targeted Questioning involves asking a quick series of carefully chosen, open\u2011ended questions directed at a strategic sample of the class and executed in a short time period\u3010585830697439298\u2020L100-L117\u3011.",
    "checklist": [
      "Identify the key concept or skill to assess.",
      "Write 3\u20135 open\u2011ended questions targeting different levels of thinking.",
      "Choose a strategic mix of students (e.g., high/medium/low readiness) to answer.",
      "Pose the first question and provide sufficient wait time for thinking.",
      "Listen attentively and note responses and misconceptions.",
      "Use responses to adjust instruction and ask follow\u2011up questions as needed.",
      "Repeat for subsequent questions, ensuring varied student participation."
    ]
  },
  {
    "name": "Show Me",
    "category": "Checking for Understanding",
    "in_one_sentence": "Ask students to actively show evidence of their understanding so the teacher can quickly collect data.",
    "purpose": "To make student thinking visible, provide immediate feedback, and ensure every student demonstrates understanding.",
    "teacher_actions": "Provide materials (e.g., mini whiteboards, cards); pose questions; direct students to display answers simultaneously; scan and address errors.",
    "student_actions": "Write or select answers; hold up responses; observe peers\u2019 answers; correct mistakes when prompted.",
    "evidence": "\u201cHave students actively show evidence of their understanding\u201d by flipping the classroom dynamic so all students demonstrate mastery before moving on\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Provide each student with a mini whiteboard, card, or other response tool.",
      "Pose a question or problem and ask students to solve it individually.",
      "Give students a brief amount of think time to work.",
      "Cue students to show their answers simultaneously (\u201cShow me\u201d).",
      "Scan responses quickly, noting common correct answers and misconceptions.",
      "Praise correct strategies and address misconceptions immediately.",
      "Repeat with additional questions to monitor understanding over time."
    ]
  },
  {
    "name": "Cold Call",
    "category": "Academic Ethos / Ratio",
    "in_one_sentence": "Call on students regardless of whether they have raised their hands to promote accountability and equitable participation.",
    "purpose": "To keep all students engaged, reduce passivity, and build an environment where everyone is prepared to contribute.",
    "teacher_actions": "Explain the Cold Call routine; provide think time; call on students unpredictably; maintain a positive tone; follow up with support or prompts.",
    "student_actions": "Stay attentive; think through each question; be ready to respond when called.",
    "evidence": "Cold Call asks teachers to \u201ccall on students regardless of whether they\u2019ve raised their hands\u201d so all students are accountable for participating\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Explain to students why Cold Call will be used and how it supports learning.",
      "Pose a question and allow adequate wait time for all students to think.",
      "Call on a student by name without asking for volunteers.",
      "Listen to the response and acknowledge effort; prompt deeper thinking if needed.",
      "Continue to Cold Call different students unpredictably throughout the lesson.",
      "Maintain a warm tone and encourage all students to be ready to contribute.",
      "Reflect on the effectiveness of Cold Call and adjust frequency as needed."
    ]
  },
  {
    "name": "Wait Time",
    "category": "Ratio / Questioning",
    "in_one_sentence": "Allow students time to think before answering a question, and if they aren\u2019t productive with that time, narrate them toward being more productive.",
    "purpose": "To increase the quality of student responses, encourage deeper thinking, and reduce impulsive answers.",
    "teacher_actions": "Pose questions; indicate that you will wait; silently count; monitor student thinking; nudge students who are off task.",
    "student_actions": "Use the silent time to think or jot down ideas; prepare to answer or contribute.",
    "evidence": "Wait Time encourages teachers to \u201callow students time to think before answering\u201d and to narrate students toward more productive use of wait time\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Pose a thought\u2011provoking question to the class.",
      "Tell students you will give them quiet time to think before you call on someone.",
      "Silently count to three or five while observing students.",
      "If students are not thinking productively, narrate (\u201cI see some of you considering examples\u2026\u201d).",
      "After the wait time, call on a student to respond.",
      "Acknowledge and build on responses; ask follow\u2011up questions or prompt peers to contribute.",
      "Reinforce the expectation that everyone uses wait time productively."
    ]
  },
  {
    "name": "Turn and Talk",
    "category": "Ratio / Discussion",
    "in_one_sentence": "Encourage students to better formulate their thoughts through short, structured partner discussions designed for efficiency and accountability.",
    "purpose": "To deepen understanding, promote articulation of ideas, and ensure all students have opportunities to talk and listen.",
    "teacher_actions": "Provide a clear prompt; designate partners; set time; monitor discussions; call on pairs to share; summarize key points.",
    "student_actions": "Face partner; listen actively; explain reasoning; build on or challenge partner\u2019s ideas.",
    "evidence": "Turn and Talk encourages students to better formulate their thoughts by including short, contained pair discussions designed for maximum efficiency and accountability\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Craft a clear, open\u2011ended question requiring explanation or reasoning.",
      "Tell students to turn to a predetermined partner or assign pairs.",
      "Set a visible timer or specify a short time limit (e.g., 1\u20132 minutes).",
      "Encourage students to take turns speaking and listening.",
      "Circulate and listen for misconceptions or exemplary thinking.",
      "Signal the end of discussion and call on a few pairs to share.",
      "Summarize or highlight key insights from the discussions."
    ]
  },
  {
    "name": "Right is Right",
    "category": "High Academic Expectations",
    "in_one_sentence": "Hold out for answers that are fully correct and meet your standards of rigor rather than settling for partially correct responses.",
    "purpose": "To maintain high expectations, ensure precision, and reinforce complete understanding.",
    "teacher_actions": "Acknowledge partially correct answers while requesting complete accuracy; ask follow\u2011up questions; provide hints without lowering standards.",
    "student_actions": "Respond fully and precisely; revise answers when prompted; strive for accuracy.",
    "evidence": "Right Is Right asks teachers to \u201chold out for answers that are all\u2011the\u2011way right or all the way to your standards of rigor\u201d when responding to student answers\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Pose a question with a clear, correct answer.",
      "Listen to student responses and identify partial correctness.",
      "Acknowledge what is correct and politely prompt the student to complete or refine the answer.",
      "Ask follow\u2011up questions or rephrase the original question to guide toward full correctness.",
      "Maintain high expectations while providing supports as needed.",
      "Once the answer meets the standard, restate it for clarity and have the student repeat it.",
      "Encourage peers to contribute if the first student struggles, reinforcing that everyone is responsible for correctness."
    ]
  },
  {
    "name": "Exit Ticket",
    "category": "Assessment / Checking for Understanding",
    "in_one_sentence": "End each class with an explicit assessment aligned to your objective to evaluate your and your students\u2019 success.",
    "purpose": "To gather data on whether students met the lesson objective and use that information to plan next steps.",
    "teacher_actions": "Design 1\u20132 targeted questions; distribute at the end of the lesson; collect and quickly analyze responses; adjust subsequent lessons.",
    "student_actions": "Complete the exit ticket independently; demonstrate understanding; reflect on learning.",
    "evidence": "Exit Tickets prompt teachers to end each class with an explicit assessment of the lesson objective that can be used to evaluate both their and their students\u2019 success\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Identify the key objective or skill to assess.",
      "Create one or two brief questions or tasks aligned with that objective.",
      "Provide clear instructions and a limited time frame.",
      "Ensure students work independently without assistance.",
      "Collect exit tickets immediately as students finish.",
      "Review responses quickly to identify mastery and misconceptions.",
      "Use the data to plan reteaching, differentiation, or next steps; provide feedback at the next meeting."
    ]
  },
  {
    "name": "Precise Praise",
    "category": "Classroom Culture / Building Character",
    "in_one_sentence": "Use positive reinforcement strategically by praising specific behaviours to motivate and inspire students while differentiating between acknowledgement and praise.",
    "purpose": "To reinforce desired behaviours, build confidence, and create a positive classroom tone grounded in respect and high expectations.",
    "teacher_actions": "Identify behaviours worth reinforcing; deliver immediate, specific praise; explain why the behaviour is noteworthy; balance praise with constructive feedback.",
    "student_actions": "Internalize and repeat praised behaviours; understand the reasons for the praise; support peers in positive actions.",
    "evidence": "Precise Praise encourages teachers to \u201cmake positive reinforcement strategic\u201d by differentiating between acknowledgement and praise and using a positive tone to deliver constructive feedback\u3010585830697439298\u2020L135-L141\u3011.",
    "checklist": [
      "Decide which behaviours, skills or efforts to reinforce (e.g., persistence, collaboration).",
      "Observe students and look for instances of the targeted behaviours.",
      "When a student demonstrates a desired behaviour, immediately deliver specific praise (e.g., \u201cI noticed you checked your answer and fixed an error without prompting \u2014 that shows responsibility\u201d).",
      "Explain why the behaviour is important for learning or classroom culture.",
      "Encourage the student to continue the behaviour and serve as a model for peers.",
      "Use acknowledgement for expected behaviours and reserve praise for noteworthy efforts or improvements.",
      "Ensure praise remains sincere and balanced; avoid overpraising or praising only high achievers."
    ]
  }
];

function populateStrategyList() {
  const listContainer = document.getElementById('strategy-list');
  listContainer.innerHTML = '';
  strategies.forEach((strategy, index) => {
    const card = document.createElement('div');
    card.className = 'strategy-card';
    card.innerHTML = `<h3>${strategy.name}</h3><p>${strategy.in_one_sentence}</p>`;
    // Apply category colour to the left border.  Fallback to primary green
    const colour = categoryColors[strategy.category] || getComputedStyle(document.documentElement).getPropertyValue('--primary-green');
    card.style.borderLeftColor = colour.trim();
    card.addEventListener('click', () => showStrategy(index));
    listContainer.appendChild(card);
  });
}

function showStrategy(index) {
  currentStrategy = strategies[index];
  document.getElementById('table-of-contents').classList.add('hidden');
  const detailsSection = document.getElementById('strategy-details');
  detailsSection.classList.remove('hidden');
  renderStrategyDetails();
}

function renderStrategyDetails() {
  const container = document.getElementById('strategy-content');
  const s = currentStrategy;
  container.innerHTML = '';
  // Set border colour based on category
  const detailColour = categoryColors[s.category] || getComputedStyle(document.documentElement).getPropertyValue('--primary-green');
  container.style.borderLeftColor = detailColour.trim();
  const title = document.createElement('h2');
  title.textContent = s.name;
  container.appendChild(title);
  const infoList = document.createElement('ul');
  infoList.innerHTML = `
    <li><strong>Category:</strong> ${s.category}</li>
    <li><strong>Purpose:</strong> ${s.purpose}</li>
    <li><strong>Teacher Actions:</strong> ${s.teacher_actions}</li>
    <li><strong>Student Actions:</strong> ${s.student_actions}</li>
    <li><strong>Evidence:</strong> ${s.evidence}</li>
  `;
  container.appendChild(infoList);
  const checklistTitle = document.createElement('h3');
  checklistTitle.textContent = 'Implementation Checklist';
  container.appendChild(checklistTitle);
  // Build checklist
  s.checklist.forEach((step, idx) => {
    const row = document.createElement('div');
    row.className = 'step-row';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    // Restore state from localStorage
    const lsKey = `${s.name}-step-${idx}`;
    checkbox.checked = localStorage.getItem(lsKey) === 'true';
    checkbox.addEventListener('change', (e) => {
      localStorage.setItem(lsKey, e.target.checked);
    });
    row.appendChild(checkbox);
    const span = document.createElement('span');
    span.textContent = `${idx + 1}. ${step}`;
    row.appendChild(span);
    // Phase select
    const select = document.createElement('select');
    const phases = ['','Pre‑Lesson','During Lesson','Post‑Lesson','Reflection'];
    phases.forEach(p => {
      const option = document.createElement('option');
      option.value = p;
      option.textContent = p;
      select.appendChild(option);
    });
    // Restore selected phase
    const phaseKey = `${s.name}-phase-${idx}`;
    select.value = localStorage.getItem(phaseKey) || '';
    select.addEventListener('change', (e) => {
      localStorage.setItem(phaseKey, e.target.value);
    });
    row.appendChild(select);
    container.appendChild(row);
  });
}

// Back button
const backBtn = document.getElementById('back-btn');
backBtn.addEventListener('click', () => {
  document.getElementById('strategy-details').classList.add('hidden');
  document.getElementById('table-of-contents').classList.remove('hidden');
});

// Initialize
let currentStrategy = null;
populateStrategyList();
