# User Research

## Interview questions
1. What work do you do, and which task do you repeat most?
2. Tell me about the last time you did it. What were the steps?
3. What part takes the most time or annoys you?
4. Have you used any AI tool for it? What happened?
5. Tell me about a time a tool or person gave you wrong information. What did you do next?
6. What do you always double-check, and why?
7. What would you need to see before trusting an AI's answer?

## Person 1: Data & AI Solutions Architect

**Task:** Turns client requirements into technical solutions and proposals.

**Exact quotes:**
- "Analyzing the RFP/requirements."
- "It helps me to summarize the requirements in minutes"
- "you can’t rely on it 100% as on date"
- "Everything; since AI hallucination is real"
- "check for references and baseline logic which AI tool has used to generate its response."

**Pain points:**
- Analyzing requirements takes the most time.
- AI does only part of the estimation and proposal work.
- Everything has to be double-checked.
- Rerunning prompts costs more tokens.

Interviewed in a call of about 12 minutes. No names recorded.

## Person 2: MLOps Engineer

**Task:** Daily monitoring of ML models on GCP.

**Exact quotes:**
- "The monitoring part is the most repetitive process been doing everyday"
- "to login to GCP account and check logs all through the process is time consuming"
- "it provided random white paper which is not even on authorized websites."
- "every supported links provided for response , should be verified by human."

**Pain points:**
- Alert emails cut off long error messages.
- Checking logs takes a long time.
- AI cited unauthorised sources until guardrails were added.

Interviewed in a call of about 16 minutes. No names recorded.

## Person 3: Software Developer (C#, .NET, SQL Server)

**Task:** Investigating application issues and debugging data problems.

**Exact quotes:**
- "Understanding an existing codebase is probably the most time-consuming part"
- "the suggestions aren't always accurate"
- "something can compile successfully and still produce incorrect results."
- "give me a way to independently verify it."

**Pain points:**
- Tracing old, poorly documented code takes time.
- AI lacks the application's business context.
- AI-written SQL can look right but miss edge cases.

Interviewed in a call of about 13 minutes. No names recorded.

## Assumptions Invalidated

| What I believed | What I found | How it changed my direction |
|---|---|---|
| People who use AI heavily would mostly trust its output. | P1 uses AI heavily but checks it all: "Everything; since AI hallucination is real" | Make answers easy to check, not only fast to generate. |
| The biggest delay would be producing answers or code. | P2 loses time finding the actual error: "to login to GCP account and check logs all through the process is time consuming" | Bring the evidence, such as the full error log, into one place. |
| Developers could use AI-generated code with little testing. | P3 says AI-written code still needs checking: "something can compile successfully and still produce incorrect results." | Give users a way to verify an answer before acting on it. |
