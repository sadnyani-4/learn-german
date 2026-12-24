import { GrammarTopic } from '../data/grammatik';
import { SchreibenPrompt } from '../data/schreiben';

type SchreibenDraftLike = { id: string; teil: 1 | 2; promptId: string; text: string; updatedAt: string; wordCount: number; };
import { DWResource } from '../data/dwResources';

export type SRSCardLike = {
  front: string;
  back: string;
  example?: string;
  deck?: string;
  source?: string;
};

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall back below
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function downloadMarkdown(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.endsWith('.md') ? filename : `${filename}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function escCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\n/g, '<br>');
}

export function lessonToMarkdown(topic: GrammarTopic): string {
  const formulaRows = topic.formulaTable
    .map((r) => `| ${escCell(r.label)} | ${escCell(r.pattern)} | ${escCell(r.note)} |`)
    .join('\n');

  const mistakes = topic.commonMistakes
    .map((m) => `> **Common mistake:** ${m.wrong}\n> **Correct:** ${m.correct}\n> **Why:** ${m.why}`)
    .join('\n\n');

  const examples = topic.guidedExamples
    .map((ex, i) => `### Example ${i + 1}\n- **German:** ${ex.de}\n- **Focus:** ${ex.focus}\n- **Why this works:** ${ex.why}`)
    .join('\n\n');

  const recap = topic.recap.map((r) => `- ${r}`).join('\n');

  const practice = topic.drills
    .map((d, i) => {
      const opts = d.options?.length ? `\n- Options: ${d.options.join(' | ')}` : '';
      return `${i + 1}. **[${d.difficulty}]** ${d.prompt}${opts}\n- Answer: ${d.answer}\n- Explanation: ${d.explanation}`;
    })
    .join('\n\n');

  return `# ${topic.title} (Goethe B2)

## 1. Explanation
**Goal:** ${topic.goal}

**When Goethe B2 uses this:** ${topic.examUse}

### Formula / Structure
| Use | Pattern | Note |
| --- | --- | --- |
${formulaRows}

### Common Mistake vs. Correct
${mistakes}

## 2. Examples
${examples}

## 3. Practice
${practice}

## 4. Summary Cheat Sheet
${recap}
`;
}

export function schreibenToMarkdown(prompt: SchreibenPrompt, draftText: string, checklist?: Record<number, boolean>): string {
  const wordCount = draftText.trim() ? draftText.trim().split(/\s+/).length : 0;
  const points = prompt.taskPoints.map((p) => `- ${p}`).join('\n');
  const checklistMd = prompt.checklist
    .map((item, i) => `- [${checklist?.[i] ? 'x' : ' '}] ${item}`)
    .join('\n');

  return `# Schreiben — ${prompt.title}

## Prompt
**Situation:** ${prompt.situation}

**Task points:**
${points}

**Target:** ${prompt.minWords}–${prompt.maxWords} words | Time: ${prompt.timeMinutes} min

## My Draft
**Word count:** ${wordCount}

${draftText.trim() ? draftText.trim() : '_No draft text yet._'}

## Self-Grading Checklist
${checklistMd}
`;
}

export function schreibenDraftCardToMarkdown(prompt: SchreibenPrompt | undefined, draft: SchreibenDraftLike): string {
  const title = prompt?.title || draft.promptId;
  const checklist = prompt?.checklist?.map((item) => `- [ ] ${item}`).join('\n') || '- [ ] Review content points\n- [ ] Check grammar and connectors';
  return `# Schreiben Draft — ${title}

- **Teil:** ${draft.teil}
- **Updated:** ${new Date(draft.updatedAt).toLocaleString()}
- **Word count:** ${draft.wordCount}

## Draft
${draft.text?.trim() || '_Empty draft._'}

## Checklist
${checklist}
`;
}

export function srsCardsToMarkdown(cards: SRSCardLike[], title = 'Goethe B2 SRS Vocabulary'): string {
  const rows = cards
    .map((c) => `| ${escCell(c.front)} | ${escCell(c.back)} | ${escCell(c.example || '')} | ${escCell(c.deck || '')} |`)
    .join('\n');
  return `# ${title}

| Term / Prompt | Meaning / Answer | Example | Deck |
| --- | --- | --- | --- |
${rows}
`;
}

export function dwMissionToMarkdown(resource: DWResource, note: string, done: boolean): string {
  return `# DW Bonus Mission — ${resource.title}

- **Source:** [DW Learn German](${resource.url})
- **URL:** ${resource.url}
- **Module:** ${resource.module}
- **Level:** ${resource.level}
- **Estimated time:** ${resource.estimatedMinutes} min
- **Status:** ${done ? 'Done' : 'Not done'}
- **Date:** ${new Date().toLocaleDateString()}

## Mission
${resource.task}

## Goethe B2 Tip
${resource.goetheTip}

## My Vocab / Notes
${note?.trim() ? note.trim() : '_No notes yet._'}
`;
}

export function todaySummaryToMarkdown(args: {
  date: string;
  dueCount: number;
  plan: { title: string; module: string; minutes: number; done: boolean; kind?: string }[];
  completedLessons: string[];
  completedDw: string[];
}): string {
  const planLines = args.plan.length
    ? args.plan.map((t) => `- [${t.done ? 'x' : ' '}] **${t.title}** (${t.module}, ${t.minutes} min${t.kind ? `, ${t.kind}` : ''})`).join('\n')
    : '- No plan tasks.';
  const lessons = args.completedLessons.length ? args.completedLessons.map((l) => `- ${l}`).join('\n') : '- None yet.';
  const dw = args.completedDw.length ? args.completedDw.map((d) => `- ${d}`).join('\n') : '- None yet.';
  return `# Goethe B2 Study Summary — ${args.date}

## Today Snapshot
- **SRS due:** ${args.dueCount}

## Today's Study Plan
${planLines}

## Lessons Completed
${lessons}

## DW Missions Completed
${dw}
`;
}

export function customNotesToMarkdown(notes: { title: string; module: string; content: string; createdAt: string }[]): string {
  if (!notes.length) return '# My Goethe B2 Notes\n\n_No notes yet._\n';
  const body = notes.map((n) => `## ${n.title}
- **Module:** ${n.module}
- **Created:** ${new Date(n.createdAt).toLocaleString()}

${n.content}`).join('\n\n---\n\n');
  return `# My Goethe B2 Notes\n\n${body}\n`;
}
