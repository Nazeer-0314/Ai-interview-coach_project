const scoreAnswer = async (question, answer) => {
  const apiKey = process.env.REACT_APP_GROQ_API_KEY;

  const prompt = `You are a strict but fair technical interview evaluator.

Question: "${question.text}"
Role: ${question.role}
Difficulty: ${question.difficulty}
Candidate's Answer: "${answer}"

Evaluate the answer and respond ONLY with a valid JSON object in this exact format with no extra text, no markdown, no backticks:
{
  "score": <number from 1 to 10>,
  "strengths": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "improvements": ["<improvement 1>", "<improvement 2>"],
  "idealAnswer": "<a concise ideal answer in 2-3 sentences>"
}`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        max_tokens: 1000,
        temperature: 0.3,
        messages: [
          {
            role: 'system',
            content: 'You are a technical interview evaluator. Always respond with valid JSON only. No markdown, no backticks, no extra text.'
          },
          {
            role: 'user',
            content: prompt
          }
        ]
      })
    });

    const data = await response.json();
    const text = data.choices[0].message.content;
    const clean = text.replace(/```json|```/g, '').trim();
    const parsed = JSON.parse(clean);
    return parsed;

  } catch (err) {
    console.error('Groq scoring error:', err);
    // Fallback if API fails
    return {
      score: 5,
      strengths: ['Answer was submitted successfully'],
      improvements: ['Could not evaluate — please try again'],
      idealAnswer: question.idealAnswer || 'No ideal answer available.'
    };
  }
};

export default scoreAnswer;