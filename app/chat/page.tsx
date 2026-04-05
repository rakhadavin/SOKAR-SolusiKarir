'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, ChevronRight, ArrowLeft, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';

// Assessment Modal Component
function AssessmentModal({ 
  isOpen, 
  onComplete,
  onClose 
}: { 
  isOpen: boolean; 
  onComplete: (answers: Record<string, string | string[]>) => void;
  onClose: () => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});

  const questions = [
    {
      id: 'degree',
      question: 'Jenjang pendidikan terakhir?',
      options: ['SMA/SMK', 'D3', 'S1', 'S2'],
    },
    {
      id: 'major',
      question: 'Jurusan/Bidang studi?',
      options: ['Teknik Informatika', 'Sistem Informasi', 'Manajemen', 'Akuntansi', 'Psikologi', 'Teknik Elektro', 'Lainnya'],
    },
    {
      id: 'interests',
      question: 'Area yang paling menarik? (Pilih maksimal 2)',
      options: ['Coding/Programming', 'Data & Analytics', 'Design & UI/UX', 'Business & Strategy', 'Marketing'],
      multi: true,
    },
    {
      id: 'preferredLocation',
      question: 'Preferensi lokasi kerja?',
      options: ['Jakarta', 'Bandung', 'Surabaya', 'Yogyakarta', 'Remote', 'Hybrid'],
    },
    {
      id: 'salaryExpectation',
      question: 'Ekspektasi gaji entry level?',
      options: ['< 5 juta', '5-7 juta', '7-10 juta', '> 10 juta', 'Fokus learning dulu'],
    },
  ];

  const currentQ = questions[step];

  const handleSelect = (value: string) => {
    const newAnswers = { ...answers };
    
    if (currentQ.multi) {
      const current = (newAnswers[currentQ.id] as string[]) || [];
      if (current.includes(value)) {
        newAnswers[currentQ.id] = current.filter(v => v !== value);
      } else if (current.length < 2) {
        newAnswers[currentQ.id] = [...current, value];
      }
    } else {
      newAnswers[currentQ.id] = value;
    }
    
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      onComplete(answers);
    }
  };

  const isSelected = (value: string) => {
    const ans = answers[currentQ.id];
    if (currentQ.multi) {
      return (ans as string[])?.includes(value);
    }
    return ans === value;
  };

  const canProceed = currentQ.multi 
    ? ((answers[currentQ.id] as string[])?.length || 0) > 0
    : !!answers[currentQ.id];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="Tutup"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        <div className="flex items-center gap-2 mb-6 pr-10">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Kenalan Dulu</h2>
            <p className="text-sm text-gray-500">Bantu AI memahami latar belakangmu</p>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">Pertanyaan {step + 1} dari {questions.length}</span>
            <div className="flex gap-1">
              {questions.map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${i <= step ? 'bg-blue-600' : 'bg-gray-200'}`}
                />
              ))}
            </div>
          </div>

          <h3 className="text-xl font-semibold text-gray-900 mb-4">{currentQ.question}</h3>

          <div className="space-y-2">
            {currentQ.options.map((option) => (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  isSelected(option)
                    ? 'border-blue-600 bg-blue-50 text-blue-900'
                    : 'border-gray-100 hover:border-blue-200 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {isSelected(option) && (
                    <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          {step > 0 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="flex-1"
            >
              Kembali
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canProceed}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
          >
            {step === questions.length - 1 ? 'Selesai' : 'Lanjut'}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
}

// Message type
interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showAssessment, setShowAssessment] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userMessage: string): { content: string; suggestions: string[] } => {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('frontend') || lowerMsg.includes('backend')) {
      return {
        content: `Pertanyaan bagus! Berikut perbedaan Frontend vs Backend Developer:\n\n**Frontend Developer:**\n• Fokus pada user interface & experience\n• Teknologi: HTML, CSS, JavaScript, React/Vue\n• Gaji entry: Rp 6-10 juta/bulan\n\n**Backend Developer:**\n• Fokus pada server, database, API\n• Teknologi: Node.js, Python, Java, Go\n• Gaji entry: Rp 7-12 juta/bulan\n\nSaya sarankan mulai dari Frontend jika kamu suka visual dan interaksi user. Backend cocok kalau kamu suka logic dan problem solving.`,
        suggestions: ['Mulai belajar Frontend', 'Backend career path', 'Fullstack option?']
      };
    }
    
    if (lowerMsg.includes('gaji') || lowerMsg.includes('salary')) {
      return {
        content: `Berikut range gaji entry-level di industri tech Indonesia 2026:\n\n💰 **Software Engineer:** Rp 7-15 juta/bulan\n💰 **Data Analyst:** Rp 6-12 juta/bulan\n💰 **UI/UX Designer:** Rp 6-10 juta/bulan\n💰 **Product Manager:** Rp 10-18 juta/bulan\n\nFaktor yang mempengaruhi:\n• Perusahaan (startup vs corporate)\n• Lokasi (Jakarta vs daerah)\n• Skill & portfolio\n• Negotiation skills`,
        suggestions: ['Tips nego gaji', 'Skill yang paling dicari', 'Perusahaan dengan gaji tinggi']
      };
    }
    
    if (lowerMsg.includes('skill') || lowerMsg.includes('belajar')) {
      return {
        content: `Skill paling dicari di 2026 untuk fresh graduate:\n\n🔥 **Technical Skills:**\n1. Python & JavaScript\n2. Data Analysis & SQL\n3. Cloud basics (AWS/GCP)\n4. API development\n\n📚 **Soft Skills:**\n1. Problem solving\n2. Communication\n3. Collaboration\n4. Critical thinking\n\nMau saya buatkan roadmap belajar untuk skill tertentu?`,
        suggestions: ['Roadmap Python', 'Belajar Data Analysis', 'Kursus gratis']
      };
    }
    
    return {
      content: `Terima kasih atas pertanyaannya! Saya bisa membantu kamu dengan:\n\n• **Eksplorasi Karir** - Temukan karir yang cocok\n• **Skill Roadmap** - Rencana belajar personal\n• **Job Market Info** - Update pasar kerja\n• **Interview Tips** - Persiapan wawancara\n\nAda topik spesifik yang ingin kamu eksplorasi?`,
      suggestions: ['Karir untuk fresh graduate', 'Skill yang dicari 2026', 'Tips membuat portfolio']
    };
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: `msg_${Date.now()}`,
      role: 'user',
      content: input,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);
    
    setTimeout(() => {
      const response = generateAIResponse(userMsg.content);
      const aiMsg: Message = {
        id: `msg_${Date.now() + 1}`,
        role: 'assistant',
        content: response.content,
        timestamp: new Date(),
        suggestions: response.suggestions,
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const handleAssessmentComplete = (answers: Record<string, string | string[]>) => {
    setShowAssessment(false);
    
    const welcomeMsg: Message = {
      id: `msg_${Date.now()}`,
      role: 'assistant',
      content: `Terima kasih telah melengkapi profilmu! 🎉\n\nBerdasarkan latar belakangmu di **${answers.major || 'bidangmu'}**, saya bisa membantu kamu dengan:\n\n• Karir apa yang cocok untuk jurusanmu?\n• Gaji entry level di industri ini?\n• Skill apa yang perlu dipelajari?\n• Tips membuat portfolio?\n\nMau diskusi tentang apa?`,
      timestamp: new Date(),
      suggestions: ['Karir untuk jurusan saya', 'Gaji entry level', 'Skill yang perlu dipelajari'],
    };
    setMessages([welcomeMsg]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="h-[calc(100vh-64px)] flex flex-col">
        <AssessmentModal 
          isOpen={showAssessment} 
          onComplete={handleAssessmentComplete}
          onClose={() => setShowAssessment(false)}
        />

        {/* Chat Header */}
        <div className="bg-white border-b px-4 py-4">
          <div className="max-w-4xl mx-auto flex items-center gap-3">
            <Link href="/" className="p-2 hover:bg-gray-100 rounded-lg transition-colors md:hidden">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </Link>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">AI Career Consultant</h1>
              <p className="text-sm text-gray-500">Online • Selalu siap membantu</p>
            </div>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user' 
                    ? 'bg-gray-200' 
                    : 'bg-gradient-to-br from-blue-500 to-purple-600'
                }`}>
                  {message.role === 'user' ? (
                    <User className="w-4 h-4 text-gray-600" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>

                <div className={`max-w-[80%] ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-800'
                  }`}>
                    <div className="whitespace-pre-line leading-relaxed text-sm">
                      {message.content}
                    </div>
                  </div>

                  {message.suggestions && message.role === 'assistant' && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {message.suggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="text-sm px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-100 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-xs text-gray-400 mt-1 block">
                    {message.timestamp.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white border-t px-4 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Tanyakan tentang karir, skill, atau gaji..."
                className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <Button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="px-6 bg-blue-600 hover:bg-blue-700 rounded-xl"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
              {['Karir untuk fresh graduate', 'Skill yang paling dicari', 'Gaji entry level', 'Tips portfolio'].map((quick) => (
                <button
                  key={quick}
                  onClick={() => setInput(quick)}
                  className="text-sm px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full hover:bg-gray-200 whitespace-nowrap transition-colors"
                >
                  {quick}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Padding */}
      <div className="h-16 md:hidden" />
    </div>
  );
}
