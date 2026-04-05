'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, 
  Map, 
  Briefcase, 
  ArrowRight, 
  Sparkles, 
  Target, 
  TrendingUp,
  Send,
  Search,
  MapPin,
  DollarSign,
  Bookmark,
  Star,
  Filter,
  ChevronRight,
  FileText,
  UserCheck,
  Users,
  Building2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';

// Feature bubbles for chat demo
const featureBubbles = [
  'Analisis Career Gap',
  'Switch Career Advice', 
  'Career Roadmap',
  'Job Market Distribution'
];

// Sample job data
const sampleJobs = [
  {
    id: 1,
    title: 'Junior Frontend Developer',
    company: 'TechStartup ID',
    location: 'Jakarta',
    type: 'Remote',
    salary: 'Rp 7-10jt/bulan',
    matchScore: 92,
    matchLabel: 'Strong Match',
    tags: ['entry-level', 'remote', 'tech'],
  },
  {
    id: 2,
    title: 'Data Analyst Intern',
    company: 'Gojek',
    location: 'Jakarta',
    type: 'Hybrid',
    salary: 'Rp 5-7jt/bulan',
    matchScore: 78,
    matchLabel: 'Good Match',
    tags: ['entry-level', 'unicorn'],
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'Tokopedia',
    location: 'Jakarta',
    type: 'On-site',
    salary: 'Rp 8-12jt/bulan',
    matchScore: 85,
    matchLabel: 'Strong Match',
    tags: ['design', 'unicorn'],
  },
];

export default function Home() {
  const [chatInput, setChatInput] = useState('');

  const handleBubbleClick = (text: string) => {
    setChatInput(text);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-blue-100 px-4 py-2 rounded-full text-sm text-blue-700 font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                <span>Powered by AI untuk generasi Indonesia</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight text-balance">
                Temukan Arah Karirmu dengan{' '}
                <span className="text-blue-600">AI Career Consultant</span>
              </h1>
              
              <p className="text-lg lg:text-xl text-gray-600 mb-8 leading-relaxed text-pretty">
                Dari eksplorasi hingga apply pekerjaan, AI membantu kamu di setiap langkah karirmu.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link href="/chat">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-6 text-base rounded-xl">
                    Mulai Sekarang
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="outline" className="px-6 py-6 text-base rounded-xl border-gray-300">
                  Lihat Demo
                </Button>
              </div>
            </div>

            {/* Right - Chat UI Mockup */}
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                {/* Chat Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">AI Career Consultant</h3>
                      <p className="text-blue-100 text-sm">Online • Siap membantu</p>
                    </div>
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="p-6 space-y-4 bg-gray-50 min-h-[280px]">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[85%]">
                      <p className="text-gray-700 text-sm leading-relaxed">
                        Halo! Saya AI Career Consultant. Saya bisa membantu kamu dengan eksplorasi karir, 
                        membuat roadmap skill, dan menemukan pekerjaan yang cocok. Ada yang bisa saya bantu?
                      </p>
                    </div>
                  </div>

                  {/* Feature Bubbles */}
                  <div className="flex flex-wrap gap-2 pl-11">
                    {featureBubbles.map((bubble) => (
                      <button
                        key={bubble}
                        onClick={() => handleBubbleClick(bubble)}
                        className="px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-medium hover:bg-blue-100 transition-colors"
                      >
                        {bubble}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-gray-100">
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="Tanya tentang karirmu..."
                      className="flex-1 px-4 py-3 bg-gray-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white hover:bg-blue-700 transition-colors">
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full blur-2xl opacity-60" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-100 rounded-full blur-3xl opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-blue-600">2.68M</div>
              <div className="text-gray-600 text-sm mt-1">Angkatan Kerja Baru/Tahun</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-green-500">70%</div>
              <div className="text-gray-600 text-sm mt-1">Target User Terbantu</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-purple-600">12+</div>
              <div className="text-gray-600 text-sm mt-1">Jalur Karir Tersedia</div>
            </div>
            <div className="text-center">
              <div className="text-3xl lg:text-4xl font-bold text-orange-500">24/7</div>
              <div className="text-gray-600 text-sm mt-1">AI Consultant Ready</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              4 Cara AI Membantu Karirmu
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty">
              Dari eksplorasi hingga aplikasi pekerjaan, kami menemanimu di setiap langkah.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <Link 
              href="/chat"
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                AI Career Consultant
              </h3>
              
              <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                Chat dengan AI untuk eksplorasi karir dan jawaban atas pertanyaan profesionalmu.
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  24/7 Available
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>

            {/* Feature 2 */}
            <Link 
              href="/roadmap"
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Map className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Skill Roadmap
              </h3>
              
              <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                Dapatkan roadmap pembelajaran personal untuk mencapai karir impianmu.
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                  12+ Career Paths
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>

            {/* Feature 3 */}
            <Link 
              href="/jobs"
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Job Portal
              </h3>
              
              <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                Temukan pekerjaan entry-level yang sesuai dengan skill dan goal-mu.
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-full">
                  Smart Matching
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>

            {/* Feature 4 - CV Generator */}
            <Link 
              href="/cv-generator"
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                CV Generator
              </h3>
              
              <p className="text-gray-600 mb-5 text-sm leading-relaxed">
                Buat CV profesional otomatis dengan AI dari file resume yang kamu upload.
              </p>
              
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                  Auto-Fill AI
                </span>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-orange-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Cara Kerja
            </h2>
            <p className="text-lg text-gray-600">
              4 langkah sederhana menuju karir yang lebih baik
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Assessment',
                description: 'Jawab 5 pertanyaan singkat tentang latar belakang dan minatmu.',
                icon: Target,
              },
              {
                step: '02',
                title: 'Konsultasi AI',
                description: 'Diskusi dengan AI untuk eksplorasi karir dan jawaban pertanyaanmu.',
                icon: MessageSquare,
              },
              {
                step: '03',
                title: 'Roadmap Skill',
                description: 'Dapatkan rencana pembelajaran terstruktur 12 minggu.',
                icon: Map,
              },
              {
                step: '04',
                title: 'Apply Kerja',
                description: 'Temukan dan apply pekerjaan yang sesuai dengan skill-mu.',
                icon: Briefcase,
              },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="relative">
                  <div className="bg-white rounded-2xl p-6 h-full shadow-sm">
                    <div className="text-5xl font-bold text-gray-100 mb-4">{item.step}</div>
                    <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden md:flex absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                      <ChevronRight className="w-6 h-6 text-gray-300" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job Portal Preview */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Temukan Pekerjaan Impianmu
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Pekerjaan entry-level yang cocok dengan skill dan preferensimu
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="bg-gray-100 rounded-2xl p-4 flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari posisi atau perusahaan..."
                  className="w-full pl-10 pr-4 py-3 bg-white rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl px-6">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            {/* Filter Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {['entry-level', 'remote', 'tech', 'design', 'unicorn'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm hover:bg-blue-50 hover:text-blue-600 cursor-pointer transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Job Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {sampleJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold">
                      {job.company.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{job.title}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span>{job.company}</span>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          <span>4.5</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                    <Bookmark className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* Match Score */}
                <div className="mb-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                    job.matchScore >= 80 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    <TrendingUp className="w-3 h-3" />
                    {job.matchScore}% {job.matchLabel}
                  </span>
                </div>

                {/* Job Details */}
                <div className="flex flex-wrap gap-3 text-sm text-gray-600 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location} • {job.type}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />
                    <span>{job.salary}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl">
                    Apply
                  </Button>
                  <Button variant="outline" className="rounded-xl">
                    Save
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/jobs">
              <Button variant="outline" className="rounded-xl px-8">
                Lihat Semua Lowongan
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI Interviewer Section for Recruiters */}
      <section className="py-16 lg:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-cyan-500/20 px-4 py-2 rounded-full text-sm text-cyan-400 font-medium mb-6">
                <Building2 className="w-4 h-4" />
                <span>Untuk Recruiter & HR</span>
              </div>
              
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight text-balance">
                Saring Kandidat Lebih Cepat dengan{' '}
                <span className="text-cyan-400">AI Interviewer</span>
              </h2>
              
              <p className="text-lg text-slate-300 mb-8 leading-relaxed text-pretty">
                Otomatisasi proses screening awal dengan AI yang dapat melakukan interview, menilai soft skill, dan memberikan rekomendasi kandidat terbaik untuk tim Anda.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  { icon: UserCheck, text: 'Interview otomatis 24/7 tanpa scheduling' },
                  { icon: Users, text: 'Screening hingga 100+ kandidat sekaligus' },
                  { icon: TrendingUp, text: 'AI scoring dan ranking kandidat' },
                ].map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                        <Icon className="w-4 h-4 text-cyan-400" />
                      </div>
                      <span className="text-slate-300">{item.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/ai-interviewer">
                  <Button className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-6 text-base rounded-xl">
                    Coba AI Interviewer
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button variant="outline" className="px-6 py-6 text-base rounded-xl border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white">
                  Lihat Demo
                </Button>
              </div>
            </div>

            {/* Right - Visual */}
            <div className="relative">
              <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700">
                {/* Interview Preview Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
                    <UserCheck className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">AI Interviewer</h3>
                    <p className="text-slate-400 text-sm">Sedang melakukan interview...</p>
                  </div>
                  <div className="ml-auto flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-sm">Live</span>
                  </div>
                </div>

                {/* Sample Interview Chat */}
                <div className="space-y-4 mb-6">
                  <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-2xl p-4">
                    <p className="text-slate-300 text-sm">
                      Ceritakan pengalaman Anda dalam menangani konflik di tim sebelumnya. Bagaimana Anda menyelesaikannya?
                    </p>
                  </div>
                  <div className="bg-slate-700 rounded-2xl p-4 ml-8">
                    <p className="text-slate-300 text-sm">
                      Di pekerjaan sebelumnya, saya pernah menghadapi situasi dimana...
                    </p>
                  </div>
                </div>

                {/* AI Analysis */}
                <div className="bg-slate-700/50 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    <span className="text-white text-sm font-medium">AI Analysis</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-400">87%</div>
                      <div className="text-xs text-slate-400">Communication</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">92%</div>
                      <div className="text-xs text-slate-400">Problem Solving</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">85%</div>
                      <div className="text-xs text-slate-400">Leadership</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 lg:p-16 text-center text-white relative overflow-hidden">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/50 to-purple-600/50 blur-3xl opacity-50" />
            
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-balance">
                Siap Mulai Karirmu?
              </h2>
              <p className="text-lg lg:text-xl text-blue-100 mb-8 max-w-2xl mx-auto text-pretty">
                Jangan bingung lagi. Mulai eksplorasi karirmu dengan AI sekarang.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link href="/chat">
                  <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-6 text-base rounded-xl">
                    Mulai Assessment
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-blue-600 px-8 py-6 text-base rounded-xl font-medium backdrop-blur-sm transition-all">
                    Coba AI Chat
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">S</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-white leading-tight">SOKAR</span>
                  <span className="text-[10px] text-gray-500 leading-tight">Solusi Karir</span>
                </div>
              </div>
              <p className="text-sm">
                AI-powered career guidance untuk generasi Indonesia.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/chat" className="hover:text-white transition-colors">AI Consultant</Link></li>
                <li><Link href="/roadmap" className="hover:text-white transition-colors">Skill Roadmap</Link></li>
                <li><Link href="/jobs" className="hover:text-white transition-colors">Job Portal</Link></li>
                <li><Link href="/cv-generator" className="hover:text-white transition-colors">CV Generator</Link></li>
                <li><Link href="/ai-interviewer" className="hover:text-white transition-colors">AI Interviewer</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="hover:text-white cursor-pointer transition-colors">Blog</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Career Tips</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">FAQ</span></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li><span className="hover:text-white cursor-pointer transition-colors">hello@careerguide.ai</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">Twitter</span></li>
                <li><span className="hover:text-white cursor-pointer transition-colors">LinkedIn</span></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            © 2026 SOKAR (Solusi Karir). All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Padding */}
      <div className="h-16 md:hidden" />
    </div>
  );
}
