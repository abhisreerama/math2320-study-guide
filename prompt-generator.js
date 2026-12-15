'use strict';

/**
 * Generates tailored, ready-to-paste AI study prompts for any day in MATH 2320.
 */
window.generateStudyPrompt = function generateStudyPrompt({
  course,
  day,
  record,
  allDays,
  allRecords,
  mode = 'practice', // 'practice' | 'coach' | 'repair' | 'quiz'
  difficulty = 'standard', // 'gentle' | 'standard' | 'stretch'
  includeProgress = true,
  includeFormulas = true,
  shortSession = true,
  variant = 0,
}) {
  const dayLabel = `Day ${String(day.number).padStart(2, '0')} (${day.date})`;
  const skills = Array.from(new Set(day.practice.map((p) => p.skill_id))).join(', ');

  const difficultyGuidance = {
    gentle: 'Keep numbers clean and coefficients small; start with a warm-up problem before reaching standard difficulty.',
    standard: 'Match the difficulty of an introductory Differential Equations readiness problem — clean algebra, conceptual focus, no messy arithmetic.',
    stretch: 'Start at standard difficulty, then step up to trickier variations that test edge cases, negative signs, domains, or method selection.',
  }[difficulty];

  const angles = [
    {
      name: 'Core Drill',
      instruction: 'Give me fresh, original problems similar in structure to today’s objective — do not repeat my existing packet problems verbatim.',
    },
    {
      name: 'Spot the Mistake',
      instruction: 'Include at least one "find the first wrong step" problem where you show a plausible flawed student solution and ask me to diagnose and fix it.',
    },
    {
      name: 'Compare & Choose',
      instruction: 'Mix in lookalike expressions or equations so I have to name WHY today’s rule/method applies before calculating.',
    },
    {
      name: 'Physics & Intuition',
      instruction: 'Connect at least one question to rates of change, growth/decay, cooling, or oscillations so I build intuition alongside mechanics.',
    },
  ];
  const angle = angles[variant % angles.length];

  const coreProblems = day.practice.filter((p) => p.group !== 'additional');
  const extraProblems = day.practice.filter((p) => p.group === 'additional');

  // Build dynamic learner status block if enabled
  const progressLines = [];
  if (includeProgress && record) {
    const coreInd = [];
    const coreRep = [];
    const coreNotYet = [];
    const extraRepOrMiss = [];
    let extraIndCount = 0;
    for (const p of coreProblems) {
      const status = record.answers?.[p.id] || 'unattempted';
      if (status === 'independent') coreInd.push(`${p.id} (${p.skill_id})`);
      else if (status === 'repaired') coreRep.push(`${p.id} (${p.skill_id}: ${p.prompt})`);
      else if (status === 'not_yet') coreNotYet.push(`${p.id} (${p.skill_id}: ${p.prompt})`);
    }
    for (const p of extraProblems) {
      const status = record.answers?.[p.id] || 'unattempted';
      if (status === 'independent') extraIndCount += 1;
      else if (status === 'repaired' || status === 'not_yet') extraRepOrMiss.push(`${p.id} (${p.skill_id})`);
    }
    if (coreInd.length) progressLines.push(`- Core (gate) solved independently: ${coreInd.join(', ')}`);
    if (coreRep.length) progressLines.push(`- Core (gate) needed hint/repair (needs fresh independent reps): ${coreRep.join('; ')}`);
    if (coreNotYet.length) progressLines.push(`- Core (gate) NOT YET correct (highest priority — extra problems cannot replace missed core skills): ${coreNotYet.join('; ')}`);
    if (extraIndCount) progressLines.push(`- Additional practice bank: ${extraIndCount}/${extraProblems.length} solved independently`);
    if (extraRepOrMiss.length) progressLines.push(`- Additional bank items flagged for retry: ${extraRepOrMiss.join(', ')}`);
    if (record.error_note && record.error_note.trim()) {
      progressLines.push(`- My error log note: "${record.error_note.trim()}"`);
    }

    // Check prerequisite days for unresolved core gaps
    if (day.prerequisite_day_ids && day.prerequisite_day_ids.length && allDays && allRecords) {
      const weakPrereqs = [];
      for (const pid of day.prerequisite_day_ids) {
        const pd = allDays.find((d) => d.id === pid);
        const pr = allRecords[pid];
        if (!pd || !pr) continue;
        const missed = pd.practice
          .filter((q) => q.group !== 'additional')
          .some((q) => {
            const s = pr.answers?.[q.id];
            return s === 'not_yet' || s === 'repaired';
          });
        if (missed) weakPrereqs.push(`Day ${String(pd.number).padStart(2, '0')} (${pd.title})`);
      }
      if (weakPrereqs.length) {
        progressLines.push(`- Earlier prerequisite days with flagged core repairs: ${weakPrereqs.join(', ')}`);
      }
    }
  }

  const lines = [];

  // Role & course grounding
  lines.push(
    `Act as my concise, rigorous MATH 2320 (Differential Equations) study coach. I am working through ${dayLabel} of my 28-day readiness bridge (aligned with Zill 12th ed. — ${day.zill}).`
  );
  lines.push('');

  // Day metadata
  lines.push(`Topic: ${day.title} [${day.stage}]`);
  lines.push(`Today's Objective: ${day.objective}`);
  if (skills) lines.push(`Target Skills: ${skills}`);
  lines.push(`Common Trap to Watch For: ${day.common_error}`);

  if (includeFormulas && day.rules && day.rules.length) {
    lines.push('');
    lines.push('Key Formulas / Patterns for Today:');
    day.rules.forEach((rule) => lines.push(`- $${rule}$`));
  }

  if (progressLines.length) {
    lines.push('');
    lines.push('My Current Status on Today’s Material:');
    progressLines.forEach((l) => lines.push(l));
  } else if (includeProgress && course?.diagnostic) {
    lines.push('');
    lines.push(
      `Background Context: On my initial diagnostic (5/8), I already demonstrated factoring, basic log simplification, power-rule derivatives, basic polynomial integration, and applying an initial condition. Prioritize today's target skills rather than reteaching basics I already know.`
    );
  }

  lines.push('');
  lines.push(`Session Style (${angle.name}):`);

  if (mode === 'practice') {
    lines.push(`1. ${angle.instruction}`);
    lines.push(`2. ${difficultyGuidance}`);
    lines.push('3. Give me ONE problem at a time (plan for 3–4 problems total). Do NOT reveal the solution or answer until I reply with my attempt.');
    lines.push('4. When I respond, check my reasoning line by line. If I make a mistake, point out the FIRST wrong step and give a small hint before showing the full fix.');
    lines.push('5. After each problem, briefly ask me how to verify my answer (e.g., differentiating back or substituting into the equation).');
  } else if (mode === 'coach') {
    lines.push('1. Start with a crisp, intuitive 4–5 sentence explanation of WHY today’s rule/method works, contrasting it against the common trap above.');
    lines.push('2. Walk through one short, original illustrative contrast example (highlighting how to recognize the right structure before calculating).');
    lines.push('3. Then quiz me one at a time with 3 short conceptual check questions (no heavy algebra) to test my understanding, waiting for my answer after each.');
    lines.push('4. Finish by asking me to teach the main idea back to you in 2–3 sentences in my own words, and critique any imprecise phrasing.');
  } else if (mode === 'repair') {
    lines.push(`1. Focus strictly on repairing mistakes around today's core skill and this repair cue: "${day.repair.action}"`);
    lines.push(`2. ${difficultyGuidance}`);
    lines.push('3. Start by asking me to solve one clean diagnostic problem step-by-step on separate lines (showing inner pieces, substitutions, or sides separately). Wait for my attempt.');
    lines.push('4. Isolate the exact FIRST step that breaks down (rule choice vs. sign/constant vs. algebra) and give me 2 targeted micro-reps on just that bottleneck.');
    lines.push('5. Distinguish clearly whether I solved each rep independently or needed a hint.');
  } else if (mode === 'quiz') {
    const count = Math.max(3, coreProblems.length);
    lines.push(`1. Run a closed-notes mini checkpoint with ${count} original problems covering today's core objective (${day.gate.type === 'checkpoint' ? 'matching a formal core checkpoint gate' : 'testing independent execution'}).`);
    lines.push(`2. ${difficultyGuidance}`);
    lines.push('3. Present all problems upfront with NO hints and NO solutions yet, and tell me to reply with my full attempts.');
    lines.push('4. Grade each response strictly as Independent (correct method + result on first try), Repaired (needed nudge), or Not Yet. Identify the first wrong step on any missed item and recommend one concrete repair drill.');
  }

  if (shortSession) {
    lines.push('');
    lines.push('Constraint: Keep your replies concise and scannable so we fit cleanly inside a focused 20-minute additional practice block (within my 45-minute daily cap).');
  }

  lines.push('');
  lines.push('Begin now with your first step.');

  return {
    text: lines.join('\n'),
    angleName: angle.name,
  };
};
