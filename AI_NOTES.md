# AI Usage Notes

## LLM Used
Gemini 1.5 Flash via Google AI Studio.

## Why Gemini?

- Fast response time
- Cost-effective for transcript processing
- Good structured extraction capability
- Handles medium-length transcripts well

## What AI Was Used For

- Drafting initial extraction prompt
- Generating initial UI scaffolding
- Suggesting schema design ideas

## What I Verified Manually

- JSON structure validation using Zod
- Edge case testing (missing owner/due date)
- Cleaned model output to ensure valid JSON
- Implemented error handling for malformed responses
- Reviewed and refactored all AI-generated code

## Limitations Observed

- Relative dates (e.g., "end of week") may not always convert to exact ISO format.
- Joint ownership extraction depends on transcript clarity.
