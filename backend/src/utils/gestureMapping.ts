/**
 * Gesture to Text/Audio Mapping
 * Maps recognized hand gestures to their text translations
 */

export const gestureMapping: Record<string, string> = {
  help: "I need help",
  emergency: "This is an emergency",
  hello: "Hello",
  goodbye: "Goodbye",
  yes: "Yes",
  no: "No",
  thank_you: "Thank you",
  please: "Please",
  water: "I need water",
  pain: "I have pain",
  bathroom: "I need to go to the bathroom",
  doctor: "I need a doctor",
  nurse: "I need a nurse",
  medicine: "I need medicine",
  sleep: "I want to sleep",
  food: "I'm hungry",
  comfortable: "I'm comfortable",
  uncomfortable: "I'm uncomfortable",
};

export const getTextFromGesture = (gesture: string): string => {
  return gestureMapping[gesture.toLowerCase()] || `Gesture: ${gesture}`;
};
