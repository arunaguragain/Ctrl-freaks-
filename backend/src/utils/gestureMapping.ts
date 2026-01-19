/**
 * Gesture to Text/Audio Mapping (Bilingual: English & Nepali)
 * Maps recognized hand gestures to their text translations
 */

export const gestureMapping = {
  // Emergency & Basic Needs
  EMERGENCY: {
    EN: "EMERGENCY – Need help!",
    NP: "आपतकालीन अवस्था – मद्दत चाहियो!",
  },
  WATER: {
    EN: "WATER – Need water!",
    NP: "पानी – पानी चाहियो!",
  },
  MEDICINE_TAKEN: {
    EN: "Medicine taken",
    NP: "औषध लिइसकेको छु",
  },
  CALL_NURSE: {
    EN: "NURSE – Call nurse!",
    NP: "नर्स – नर्स बोलाउनुस्!",
  },
  HEADACHE: {
    EN: "HEADACHE – Head pain!",
    NP: "सिरदर्द – सिर दुखेको छ!",
  },
  STOMACH_PAIN: {
    EN: "STOMACH PAIN – Stomach pain!",
    NP: "पेट दर्द – पेट दुखेको छ!",
  },
  LEFT_PAIN: {
    EN: "LEFT PAIN – Pain on left side!",
    NP: "बायाँ पक्षको दर्द – बायाँ पक्षमा दर्द छ!",
  },
  RIGHT_PAIN: {
    EN: "RIGHT PAIN – Pain on right side!",
    NP: "दायाँ पक्षको दर्द – दायाँ पक्षमा दर्द छ!",
  },
  LEFT_DIRECTION: {
    EN: "Left side pain",
    NP: "बाँया पट्टि दुखाइ",
  },
  RIGHT_DIRECTION: {
    EN: "Right side pain",
    NP: "दायाँ पट्टि दुखाइ",
  },
  // Original gestures
  help: {
    EN: "I need help",
    NP: "मलाई सहायता चाहियो",
  },
  hello: {
    EN: "Hello",
    NP: "नमस्ते",
  },
  goodbye: {
    EN: "Goodbye",
    NP: "अलविदा",
  },
  yes: {
    EN: "Yes",
    NP: "हो",
  },
  no: {
    EN: "No",
    NP: "होइन",
  },
  thank_you: {
    EN: "Thank you",
    NP: "धन्यवाद",
  },
  please: {
    EN: "Please",
    NP: "कृपया",
  },
  bathroom: {
    EN: "I need to go to the bathroom",
    NP: "मलाई बाथरुम जान चाहियो",
  },
  doctor: {
    EN: "I need a doctor",
    NP: "मलाई डाक्टर चाहियो",
  },
  nurse: {
    EN: "I need a nurse",
    NP: "मलाई नर्स चाहियो",
  },
  medicine: {
    EN: "I need medicine",
    NP: "मलाई औषधि चाहियो",
  },
  sleep: {
    EN: "I want to sleep",
    NP: "मलाई सुत्न चाहियो",
  },
  food: {
    EN: "I'm hungry",
    NP: "मलाई भोक लागेको छ",
  },
  comfortable: {
    EN: "I'm comfortable",
    NP: "मलाई आरामदायक छ",
  },
  uncomfortable: {
    EN: "I'm uncomfortable",
    NP: "मलाई असहज छ",
  },
} as Record<string, { EN: string; NP: string }>;

export const getTextFromGesture = (
  gesture: string,
  language: "EN" | "NP" = "EN"
): string => {
  const key = gesture.toUpperCase();
  const translations = gestureMapping[key];

  if (translations) {
    return translations[language];
  }

  return `Gesture: ${gesture}`;
};
