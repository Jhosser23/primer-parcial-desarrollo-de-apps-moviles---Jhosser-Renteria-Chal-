import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI('AIzaSyAmGAEwVTyKfYgn5S7j3UqIIh8XDrrhLHQ');

export const getWattsFromComponents = async (prompt) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return text;
  } catch (error) {
    console.error('Error al consultar Gemini:', error);
    throw new Error('Error al conectar con la IA.');
  }
};
