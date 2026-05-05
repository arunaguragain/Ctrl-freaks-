'use client';

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">


      {/* Mission Statement - Full Width Alternate */}
      <div className="bg-white py-16 px-8">
        <div className="max-w-7xl mx-auto">

          <h2 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
          <p className="text-lg text-slate-700 leading-relaxed max-w-4xl">
            This AI-powered interpreter is designed to help healthcare professionals communicate 
            effectively with deaf and hard-of-hearing patients who use Nepali Sign Language. By 
            providing real-time translation and emergency detection, we aim to ensure that all 
            patients receive equal access to quality healthcare, regardless of communication barriers.
          </p>
        </div>
      </div>

      {/* Key Features - Full Width Grid */}
      <div className="bg-gradient-to-b from-slate-100 to-slate-50 py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Key Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Real-time Gesture Recognition',
                description: 'AI-powered camera analyzes hand gestures in real-time to interpret Nepali Sign Language.',
                icon: '🎥'
              },
              {
                title: 'AI-Powered Intelligence',
                description: 'Advanced machine learning models trained specifically on Nepali Sign Language patterns.',
                icon: '🤖'
              },
              {
                title: 'Bilingual Support',
                description: 'Instant translation between Nepali and English to facilitate clear communication.',
                icon: '🌐'
              },
              {
                title: 'Text-to-Speech',
                description: 'Automatic audio output helps medical staff hear the interpreted messages clearly.',
                icon: '🔊'
              },
              {
                title: 'Emergency Detection',
                description: 'Automatically identifies emergency signs and alerts medical staff immediately.',
                icon: '🚨'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-slate-200">
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How It Works - Full Width */}
      <div className="bg-white py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-16 text-center">How It Works</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                step: '1',
                title: 'Camera Captures Gestures',
                description: 'The patient performs sign language in front of the camera. The system captures hand movements and positions in real-time.'
              },
              {
                step: '2',
                title: 'AI Analyzes Patterns',
                description: 'Advanced machine learning algorithms process the visual data and match it against a database of Nepali Sign Language gestures.'
              },
              {
                step: '3',
                title: 'Translation & Display',
                description: 'The recognized sign is translated to text (Nepali or English) and displayed on screen with a confidence score.'
              },
              {
                step: '4',
                title: 'Audio Output',
                description: 'The text-to-speech system speaks the translated message aloud, ensuring clear communication with medical staff.'
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {item.step}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Usage Guidelines - Full Width Accent */}
      <div className="bg-blue-50 py-20 px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-10">Usage Guidelines</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              'Ensure good lighting conditions for optimal gesture recognition',
              'Keep hands clearly visible within the camera frame',
              'Allow the patient to complete each gesture before moving to the next',
              'Pay attention to confidence scores - low scores may indicate unclear gestures',
              'Enable audio output for hands-free communication',
              'In emergencies, use the Emergency screen for quick phrase buttons'
            ].map((guideline, index) => (
              <div key={index} className="flex items-start gap-4 bg-white rounded-lg p-6 shadow-sm">
                <svg className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="text-slate-700">{guideline}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer - Full Width */}
      <div className="bg-slate-100 py-8 px-8 text-center text-slate-600">
        <p className="text-sm mb-1">© 2026 Nepali Sign Language Interpreter - Healthcare Edition</p>
        <p className="text-xs text-slate-500">Designed for accessibility and ease of use</p>
      </div>
    </div>
  );
}
