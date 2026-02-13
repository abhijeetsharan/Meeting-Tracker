# Prompts Used During Development

## Extraction Prompt

Extract action items from the meeting transcript.

Return ONLY valid JSON array:
[
  {
    "task": string,
    "owner": string | null,
    "due_date": "YYYY-MM-DD" | null
  }
]

If owner or due date is unclear, return null.
Do not wrap output in markdown.
Do not add explanations.

Transcript:
{transcript}

---

## Status Check Prompt

Reply with OK.
