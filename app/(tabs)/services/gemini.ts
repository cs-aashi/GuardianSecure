import axios from 'axios';

const API_KEY = 'PASTE_YOUR_API_KEY_HERE';

export const askGemini = async (prompt: string) => {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt,
              },
            ],
          },
        ],
      }
    );

    return response.data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.log(error);
    return 'Failed to get AI response.';
  }
};