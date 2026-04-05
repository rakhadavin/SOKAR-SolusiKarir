'use client';

import { useState } from 'react';
import { 
  UserCheck, 
  Play, 
  Pause,
  Mic,
  MicOff,
  Video,
  VideoOff,
  Send,
  Sparkles,
  Clock,
  CheckCircle,
  ArrowRight,
  Building2,
  Users,
  TrendingUp,
  BarChart3,
  Download,
  ChevronRight,
  Star,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';

type InterviewMode = 'landing' | 'setup' | 'interview' | 'results';
type UserType = 'candidate' | 'recruiter';

interface InterviewQuestion {
  id: number;
  question: string;
  category: string;
  answered: boolean;
  score?: number;
}

const sampleQuestions: InterviewQuestion[] = [
  { id: 1, question: 'Ceritakan tentang diri Anda dan latar belakang pendidikan Anda.', category: 'Introduction', answered: false },
  { id: 2, question: 'Mengapa Anda tertarik dengan posisi ini?', category: 'Motivation', answered: false },
  { id: 3, question: 'Ceritakan pengalaman Anda dalam menangani konflik di tim.', category: 'Soft Skills', answered: false },
  { id: 4, question: 'Apa kelebihan dan kelemahan utama Anda?', category: 'Self-Awareness', answered: false },
  { id: 5, question: 'Dimana Anda melihat diri Anda dalam 5 tahun ke depan?', category: 'Career Goals', answered: false },
];

export default function AIInterviewerPage() {
  const [mode, setMode] = useState<InterviewMode>('landing');
  const [userType, setUserType] = useState<UserType>('candidate');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questions, setQuestions] = useState<InterviewQuestion[]>(sampleQuestions);
  const [isRecording, setIsRecording] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [textAnswer, setTextAnswer] = useState('');
  const [jobPosition, setJobPosition] = useState('');
  const [companyName, setCompanyName] = useState('');

  const handleStartInterview = () => {
    if (userType === 'candidate') {
      setMode('interview');
    } else {
      setMode('setup');
    }
  };

  const handleAnswerSubmit = () => {
    if (currentQuestion < questions.length - 1) {
      const updatedQuestions = [...questions];
      updatedQuestions[currentQuestion].answered = true;
      updatedQuestions[currentQuestion].score = Math.floor(Math.random() * 20) + 80;
      setQuestions(updatedQuestions);
      setCurrentQuestion(prev => prev + 1);
      setTextAnswer('');
    } else {
      const updatedQuestions = [...questions];
      updatedQuestions[currentQuestion].answered = true;
      updatedQuestions[currentQuestion].score = Math.floor(Math.random() * 20) + 80;
      setQuestions(updatedQuestions);
      setMode('results');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Landing Mode */}
        {mode === 'landing' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-cyan-100 px-4 py-2 rounded-full text-sm text-cyan-700 font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Interview Simulation</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight text-balance">
                Latih Interview dengan{' '}
                <span className="text-cyan-600">AI Interviewer</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-8 leading-relaxed text-pretty">
                Simulasi interview realistis dengan AI. Dapatkan feedback instan dan tingkatkan peluang lolos interview.
              </p>
            </div>

            {/* User Type Selection */}
            <div className="max-w-2xl mx-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Pilih Peran Anda</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {/* Candidate Card */}
                <button
                  onClick={() => setUserType('candidate')}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    userType === 'candidate'
                      ? 'border-cyan-500 bg-cyan-50'
                      : 'border-gray-200 hover:border-cyan-300 bg-white'
                  }`}
                >
                  <div className="w-12 h-12 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
                    <UserCheck className="w-6 h-6 text-cyan-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Kandidat</h3>
                  <p className="text-gray-600 text-sm">
                    Latih skill interview Anda dengan simulasi AI dan dapatkan feedback untuk improvement.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-1 rounded-full">Interview Simulation</span>
                    <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-1 rounded-full">AI Feedback</span>
                  </div>
                </button>

                {/* Recruiter Card */}
                <button
                  onClick={() => setUserType('recruiter')}
                  className={`p-6 rounded-2xl border-2 transition-all text-left ${
                    userType === 'recruiter'
                      ? 'border-cyan-500 bg-cyan-50'
                      : 'border-gray-200 hover:border-cyan-300 bg-white'
                  }`}
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center mb-4">
                    <Building2 className="w-6 h-6 text-slate-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">Recruiter / HR</h3>
                  <p className="text-gray-600 text-sm">
                    Setup interview otomatis untuk screening kandidat dengan AI scoring dan ranking.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full">Auto Screening</span>
                    <span className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded-full">AI Scoring</span>
                  </div>
                </button>
              </div>

              <div className="mt-8 text-center">
                <Button 
                  onClick={handleStartInterview}
                  className="bg-cyan-500 hover:bg-cyan-600 rounded-xl px-8 py-6 text-base"
                >
                  Mulai Sekarang
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                {
                  icon: Mic,
                  title: 'Voice Recognition',
                  description: 'Jawab pertanyaan dengan suara seperti interview sungguhan.',
                },
                {
                  icon: Sparkles,
                  title: 'AI Analysis',
                  description: 'Analisis jawaban real-time untuk komunikasi, konten, dan delivery.',
                },
                {
                  icon: BarChart3,
                  title: 'Detailed Report',
                  description: 'Dapatkan laporan lengkap dengan skor dan rekomendasi improvement.',
                },
              ].map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="bg-white rounded-2xl p-6 border border-gray-100">
                    <div className="w-10 h-10 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-cyan-600" />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 text-sm">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Recruiter Setup Mode */}
        {mode === 'setup' && (
          <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Setup Interview AI</h1>
              <p className="text-gray-600">Konfigurasi interview untuk kandidat Anda</p>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nama Perusahaan</label>
                <Input
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="PT. Contoh Indonesia"
                  className="rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Posisi yang Dibuka</label>
                <Input
                  value={jobPosition}
                  onChange={(e) => setJobPosition(e.target.value)}
                  placeholder="Frontend Developer"
                  className="rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipe Pertanyaan</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Behavioral', 'Technical', 'Case Study', 'Culture Fit'].map((type) => (
                    <label key={type} className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50">
                      <input type="checkbox" className="rounded text-cyan-500" defaultChecked={type === 'Behavioral' || type === 'Culture Fit'} />
                      <span className="text-sm text-gray-700">{type}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Jumlah Pertanyaan</label>
                <select className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option>5 pertanyaan (15-20 menit)</option>
                  <option>10 pertanyaan (30-40 menit)</option>
                  <option>15 pertanyaan (45-60 menit)</option>
                </select>
              </div>

              <div className="flex items-center justify-between p-4 bg-cyan-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-cyan-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Invite Kandidat</p>
                    <p className="text-sm text-gray-600">Kirim link interview ke kandidat</p>
                  </div>
                </div>
                <Button variant="outline" className="rounded-xl">
                  Generate Link
                </Button>
              </div>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" className="rounded-xl" onClick={() => setMode('landing')}>
                Kembali
              </Button>
              <Button className="bg-cyan-500 hover:bg-cyan-600 rounded-xl" onClick={() => setMode('interview')}>
                Preview Interview
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {/* Interview Mode */}
        {mode === 'interview' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Progress Header */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900">AI Interviewer</h2>
                    <p className="text-sm text-gray-500">Interview Simulation</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>12:34</span>
                  </div>
                  <div className="text-sm font-medium text-cyan-600">
                    Pertanyaan {currentQuestion + 1} / {questions.length}
                  </div>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-cyan-500 transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Question Area */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Interview Area */}
              <div className="lg:col-span-2 space-y-6">
                {/* Video Area */}
                <div className="bg-slate-900 rounded-2xl aspect-video relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <UserCheck className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-white font-medium">AI Interviewer</p>
                    </div>
                  </div>
                  
                  {/* Self Video */}
                  <div className="absolute bottom-4 right-4 w-32 h-24 bg-slate-800 rounded-xl border-2 border-slate-700 flex items-center justify-center">
                    {isVideoOn ? (
                      <div className="text-center text-slate-400">
                        <Video className="w-6 h-6 mx-auto mb-1" />
                        <span className="text-xs">You</span>
                      </div>
                    ) : (
                      <VideoOff className="w-6 h-6 text-slate-500" />
                    )}
                  </div>

                  {/* Recording Indicator */}
                  {isRecording && (
                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 px-3 py-1.5 rounded-full">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                      <span className="text-white text-sm font-medium">Recording</span>
                    </div>
                  )}
                </div>

                {/* Current Question */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-cyan-600 bg-cyan-100 px-2 py-1 rounded-full">
                      {questions[currentQuestion].category}
                    </span>
                  </div>
                  <p className="text-lg text-gray-900 font-medium leading-relaxed">
                    {questions[currentQuestion].question}
                  </p>
                </div>

                {/* Answer Input */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3 mb-4">
                    <button
                      onClick={() => setIsMicOn(!isMicOn)}
                      className={`p-3 rounded-xl transition-colors ${
                        isMicOn ? 'bg-cyan-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {isMicOn ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => setIsVideoOn(!isVideoOn)}
                      className={`p-3 rounded-xl transition-colors ${
                        isVideoOn ? 'bg-cyan-500 text-white' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                    </button>
                    <button
                      onClick={() => setIsRecording(!isRecording)}
                      className={`p-3 rounded-xl transition-colors ${
                        isRecording ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {isRecording ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                    </button>
                    <span className="text-sm text-gray-500 ml-2">
                      {isRecording ? 'Klik untuk berhenti merekam' : 'Klik untuk mulai menjawab'}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Input
                      value={textAnswer}
                      onChange={(e) => setTextAnswer(e.target.value)}
                      placeholder="Atau ketik jawaban Anda di sini..."
                      className="rounded-xl"
                    />
                    <Button 
                      onClick={handleAnswerSubmit}
                      className="bg-cyan-500 hover:bg-cyan-600 rounded-xl"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Sidebar - Questions List */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 sticky top-24">
                  <h3 className="font-bold text-gray-900 mb-4">Daftar Pertanyaan</h3>
                  <div className="space-y-2">
                    {questions.map((q, index) => (
                      <div
                        key={q.id}
                        className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                          index === currentQuestion
                            ? 'bg-cyan-50 border border-cyan-200'
                            : q.answered
                            ? 'bg-green-50'
                            : 'bg-gray-50'
                        }`}
                      >
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                          q.answered
                            ? 'bg-green-500 text-white'
                            : index === currentQuestion
                            ? 'bg-cyan-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {q.answered ? <CheckCircle className="w-4 h-4" /> : index + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-gray-600 truncate">{q.category}</p>
                        </div>
                        {q.score && (
                          <span className="text-xs font-medium text-green-600">{q.score}%</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <Button 
                      variant="outline" 
                      className="w-full rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => setMode('landing')}
                    >
                      Akhiri Interview
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results Mode */}
        {mode === 'results' && (
          <div className="max-w-3xl mx-auto space-y-8">
            {/* Success Header */}
            <div className="text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Interview Selesai!</h1>
              <p className="text-gray-600">Berikut hasil analisis AI terhadap interview Anda</p>
            </div>

            {/* Overall Score */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <p className="text-gray-600 mb-2">Overall Score</p>
              <div className="text-6xl font-bold text-cyan-600 mb-4">
                {Math.round(questions.reduce((acc, q) => acc + (q.score || 0), 0) / questions.length)}%
              </div>
              <div className="flex justify-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${
                      star <= 4 ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-green-600 font-medium mt-4">Sangat Baik!</p>
            </div>

            {/* Category Scores */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Skor per Kategori</h3>
              <div className="space-y-4">
                {[
                  { label: 'Communication', score: 88, color: 'bg-blue-500' },
                  { label: 'Problem Solving', score: 92, color: 'bg-green-500' },
                  { label: 'Confidence', score: 85, color: 'bg-purple-500' },
                  { label: 'Content Quality', score: 90, color: 'bg-orange-500' },
                ].map((cat) => (
                  <div key={cat.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-700">{cat.label}</span>
                      <span className="font-medium text-gray-900">{cat.score}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${cat.color} transition-all`}
                        style={{ width: `${cat.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Question Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-bold text-gray-900 mb-4">Detail per Pertanyaan</h3>
              <div className="space-y-3">
                {questions.map((q, index) => (
                  <div key={q.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center text-sm font-medium text-cyan-600">
                        {index + 1}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{q.category}</p>
                        <p className="text-xs text-gray-500 truncate max-w-[200px]">{q.question}</p>
                      </div>
                    </div>
                    <div className={`text-lg font-bold ${
                      (q.score || 0) >= 85 ? 'text-green-600' : 'text-orange-600'
                    }`}>
                      {q.score}%
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl p-6 border border-cyan-100">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-cyan-600" />
                <h3 className="font-bold text-gray-900">Rekomendasi AI</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Tingkatkan penggunaan contoh konkret saat menjawab pertanyaan behavioral.',
                  'Latih tempo berbicara agar lebih natural dan tidak terlalu cepat.',
                  'Gunakan struktur STAR (Situation, Task, Action, Result) untuk jawaban yang lebih terstruktur.',
                ].map((rec, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <ChevronRight className="w-4 h-4 text-cyan-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="outline" className="rounded-xl" onClick={() => setMode('landing')}>
                <Play className="w-4 h-4 mr-2" />
                Latihan Lagi
              </Button>
              <Button className="bg-cyan-500 hover:bg-cyan-600 rounded-xl">
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
              <Link href="/jobs">
                <Button variant="outline" className="rounded-xl">
                  Cari Lowongan
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Padding */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
