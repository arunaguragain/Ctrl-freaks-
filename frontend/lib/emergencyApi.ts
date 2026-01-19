const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const emergencyApi = {
  // Fetch all emergency phrases from backend
  async getPhrases() {
    const response = await fetch(`${API_BASE_URL}/api/emergency/phrases`);
    if (!response.ok) throw new Error('Failed to fetch phrases');
    return response.json();
  },

  // Get audio for a specific phrase (backend TTS)
  async speakPhrase(phrase: string, language = 'ne-NP'): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/api/emergency/speak`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phrase, language }),
    });
    
    if (!response.ok) throw new Error('Failed to generate speech');
    return response.blob();
  },

  // Log emergency action
  async logEmergency(phrase: string, userId?: string) {
    const response = await fetch(`${API_BASE_URL}/api/emergency/log`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        phrase,
        userId,
        timestamp: new Date().toISOString(),
      }),
    });
    
    if (!response.ok) throw new Error('Failed to log emergency');
    return response.json();
  },
};
