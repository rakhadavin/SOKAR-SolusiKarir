'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Clock, 
  ChevronDown,
  ChevronUp,
  Play,
  BookOpen,
  ExternalLink,
  ArrowRight,
  Target,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import Navbar from '@/components/layout/Navbar';

// Career data
const careerRoles = [
  {
    id: 'frontend',
    title: 'Frontend Developer',
    description: 'Membangun user interface dan experience untuk web applications',
    industry: 'Technology',
    salaryRange: 'Rp 7-15 juta/bulan',
    demandLevel: 'High',
    requiredSkills: [
      { name: 'HTML/CSS', priority: 'critical' },
      { name: 'JavaScript', priority: 'critical' },
      { name: 'React', priority: 'critical' },
      { name: 'TypeScript', priority: 'important' },
      { name: 'Git', priority: 'important' },
    ],
    roadmap: {
      totalDuration: '12 minggu',
      phases: [
        {
          id: 'phase1',
          name: 'Foundation',
          duration: '4 minggu',
          milestones: [
            { id: 'm1', week: 1, topic: 'HTML & CSS Basics', description: 'Struktur web dan styling dasar', resources: [{ id: 'r1', title: 'FreeCodeCamp HTML/CSS', type: 'course', provider: 'FreeCodeCamp', duration: '10 jam', cost: 'free' }] },
            { id: 'm2', week: 2, topic: 'CSS Flexbox & Grid', description: 'Layout modern dan responsive design', resources: [{ id: 'r2', title: 'CSS Grid Garden', type: 'practice', provider: 'Codepip', duration: '2 jam', cost: 'free' }] },
            { id: 'm3', week: 3, topic: 'JavaScript Fundamentals', description: 'Variabel, functions, DOM manipulation', resources: [{ id: 'r3', title: 'JavaScript.info', type: 'article', provider: 'JavaScript.info', duration: '15 jam', cost: 'free' }] },
            { id: 'm4', week: 4, topic: 'Project: Portfolio Website', description: 'Buat portfolio pribadi dengan HTML, CSS, JS', resources: [] },
          ]
        },
        {
          id: 'phase2',
          name: 'Framework & Tools',
          duration: '4 minggu',
          milestones: [
            { id: 'm5', week: 5, topic: 'React Basics', description: 'Components, props, state', resources: [{ id: 'r4', title: 'React Official Tutorial', type: 'course', provider: 'React.dev', duration: '8 jam', cost: 'free' }] },
            { id: 'm6', week: 6, topic: 'React Hooks & State Management', description: 'useState, useEffect, context', resources: [] },
            { id: 'm7', week: 7, topic: 'TypeScript Introduction', description: 'Type safety untuk JavaScript', resources: [] },
            { id: 'm8', week: 8, topic: 'Project: React Todo App', description: 'Build complete CRUD application', resources: [] },
          ]
        },
        {
          id: 'phase3',
          name: 'Professional Skills',
          duration: '4 minggu',
          milestones: [
            { id: 'm9', week: 9, topic: 'Git & GitHub', description: 'Version control dan collaboration', resources: [] },
            { id: 'm10', week: 10, topic: 'API Integration', description: 'Fetch data dari REST APIs', resources: [] },
            { id: 'm11', week: 11, topic: 'Testing Basics', description: 'Unit testing dengan Jest', resources: [] },
            { id: 'm12', week: 12, topic: 'Portfolio Project', description: 'Build showcase project untuk portfolio', resources: [] },
          ]
        }
      ]
    }
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    description: 'Menganalisis data untuk memberikan business insights',
    industry: 'Technology',
    salaryRange: 'Rp 6-12 juta/bulan',
    demandLevel: 'High',
    requiredSkills: [
      { name: 'SQL', priority: 'critical' },
      { name: 'Python', priority: 'critical' },
      { name: 'Excel', priority: 'important' },
      { name: 'Data Visualization', priority: 'important' },
    ],
    roadmap: {
      totalDuration: '12 minggu',
      phases: [
        {
          id: 'phase1',
          name: 'Foundation',
          duration: '4 minggu',
          milestones: [
            { id: 'm1', week: 1, topic: 'Excel Advanced', description: 'Pivot tables, VLOOKUP, formulas', resources: [] },
            { id: 'm2', week: 2, topic: 'SQL Basics', description: 'SELECT, WHERE, JOIN, GROUP BY', resources: [] },
            { id: 'm3', week: 3, topic: 'SQL Advanced', description: 'Subqueries, window functions', resources: [] },
            { id: 'm4', week: 4, topic: 'Project: SQL Analysis', description: 'Analyze dataset dengan SQL', resources: [] },
          ]
        },
        {
          id: 'phase2',
          name: 'Python & Visualization',
          duration: '4 minggu',
          milestones: [
            { id: 'm5', week: 5, topic: 'Python Basics', description: 'Variables, functions, loops', resources: [] },
            { id: 'm6', week: 6, topic: 'Pandas & NumPy', description: 'Data manipulation libraries', resources: [] },
            { id: 'm7', week: 7, topic: 'Data Visualization', description: 'Matplotlib, Seaborn, Plotly', resources: [] },
            { id: 'm8', week: 8, topic: 'Project: Python Analysis', description: 'Complete data analysis project', resources: [] },
          ]
        },
        {
          id: 'phase3',
          name: 'Business Skills',
          duration: '4 minggu',
          milestones: [
            { id: 'm9', week: 9, topic: 'Statistics Basics', description: 'Descriptive & inferential stats', resources: [] },
            { id: 'm10', week: 10, topic: 'Dashboard Building', description: 'Tableau atau Power BI', resources: [] },
            { id: 'm11', week: 11, topic: 'Business Communication', description: 'Presenting insights to stakeholders', resources: [] },
            { id: 'm12', week: 12, topic: 'Portfolio Project', description: 'End-to-end analysis project', resources: [] },
          ]
        }
      ]
    }
  },
  {
    id: 'uiux',
    title: 'UI/UX Designer',
    description: 'Merancang user interface dan experience yang intuitif',
    industry: 'Design',
    salaryRange: 'Rp 6-12 juta/bulan',
    demandLevel: 'High',
    requiredSkills: [
      { name: 'Figma', priority: 'critical' },
      { name: 'User Research', priority: 'critical' },
      { name: 'Prototyping', priority: 'important' },
      { name: 'Design Systems', priority: 'important' },
    ],
    roadmap: {
      totalDuration: '12 minggu',
      phases: [
        {
          id: 'phase1',
          name: 'Design Foundation',
          duration: '4 minggu',
          milestones: [
            { id: 'm1', week: 1, topic: 'Design Principles', description: 'Color, typography, layout', resources: [] },
            { id: 'm2', week: 2, topic: 'Figma Basics', description: 'Tools, frames, components', resources: [] },
            { id: 'm3', week: 3, topic: 'UI Components', description: 'Buttons, forms, navigation', resources: [] },
            { id: 'm4', week: 4, topic: 'Project: UI Redesign', description: 'Redesign existing app', resources: [] },
          ]
        },
        {
          id: 'phase2',
          name: 'UX Research',
          duration: '4 minggu',
          milestones: [
            { id: 'm5', week: 5, topic: 'User Research Methods', description: 'Interviews, surveys, personas', resources: [] },
            { id: 'm6', week: 6, topic: 'Information Architecture', description: 'Sitemaps, user flows', resources: [] },
            { id: 'm7', week: 7, topic: 'Wireframing', description: 'Low-fidelity design', resources: [] },
            { id: 'm8', week: 8, topic: 'Usability Testing', description: 'Testing dengan real users', resources: [] },
          ]
        },
        {
          id: 'phase3',
          name: 'Professional Portfolio',
          duration: '4 minggu',
          milestones: [
            { id: 'm9', week: 9, topic: 'Prototyping', description: 'Interactive prototypes di Figma', resources: [] },
            { id: 'm10', week: 10, topic: 'Design Systems', description: 'Creating reusable components', resources: [] },
            { id: 'm11', week: 11, topic: 'Case Study Writing', description: 'Dokumentasi design process', resources: [] },
            { id: 'm12', week: 12, topic: 'Portfolio Website', description: 'Build design portfolio', resources: [] },
          ]
        }
      ]
    }
  },
];

// Career Selection View
function CareerSelection({ onSelect }: { onSelect: (career: typeof careerRoles[0]) => void }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const industries = ['All', 'Technology', 'Design', 'Finance', 'Marketing'];

  const filteredCareers = careerRoles.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || career.industry === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
          Pilih Jalur Karir Impianmu
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          AI akan membuat roadmap personal berdasarkan karir yang kamu pilih
        </p>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Cari karir..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setFilter(ind)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                filter === ind
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </div>

      {/* Career Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <button
            key={career.id}
            onClick={() => onSelect(career)}
            className="text-left bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                {career.title.charAt(0)}
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                career.demandLevel === 'High' 
                  ? 'bg-green-100 text-green-700' 
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {career.demandLevel} Demand
              </span>
            </div>

            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
              {career.title}
            </h3>
            
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">
              {career.description}
            </p>

            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <DollarSign className="w-4 h-4" />
                <span>{career.salaryRange}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{career.industry}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span>Roadmap: {career.roadmap.totalDuration}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">
                  {career.requiredSkills.length} skills required
                </span>
                <ArrowRight className="w-5 h-5 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Roadmap View
function RoadmapView({ 
  career, 
  onBack 
}: { 
  career: typeof careerRoles[0]; 
  onBack: () => void;
}) {
  const [expandedPhase, setExpandedPhase] = useState<string | null>(career.roadmap.phases[0]?.id);
  const [completedMilestones, setCompletedMilestones] = useState<string[]>([]);
  const [userSkills, setUserSkills] = useState<string[]>([]);

  const commonSkills = ['HTML/CSS', 'JavaScript', 'React', 'TypeScript', 'Python', 'SQL', 'Git', 'Figma', 'Excel'];

  const toggleMilestone = (milestoneId: string) => {
    setCompletedMilestones(prev => 
      prev.includes(milestoneId)
        ? prev.filter(id => id !== milestoneId)
        : [...prev, milestoneId]
    );
  };

  const toggleSkill = (skill: string) => {
    setUserSkills(prev =>
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill]
    );
  };

  const calculateProgress = () => {
    const total = career.roadmap.phases.reduce(
      (acc, phase) => acc + phase.milestones.length, 
      0
    );
    return Math.round((completedMilestones.length / total) * 100);
  };

  const calculateMatchScore = () => {
    const matches = career.requiredSkills.filter(skill => 
      userSkills.includes(skill.name)
    ).length;
    return Math.round((matches / career.requiredSkills.length) * 100);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" onClick={onBack} className="rounded-xl">
          ← Kembali
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Roadmap: {career.title}</h1>
          <p className="text-gray-600">{career.roadmap.totalDuration} • {calculateProgress()}% Complete</p>
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold">Progress Belajarmu</h2>
            <p className="text-blue-100">
              {completedMilestones.length} dari{' '}
              {career.roadmap.phases.reduce((acc, p) => acc + p.milestones.length, 0)} milestone selesai
            </p>
          </div>
          <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
            <Target className="w-8 h-8" />
          </div>
        </div>
        <Progress value={calculateProgress()} className="h-3 bg-white/20" />
      </div>

      {/* Skill Gap Analysis */}
      <div className="bg-white rounded-2xl p-6 border border-gray-200 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Analisis Skill Gap</h2>
            <p className="text-gray-600">Bandingkan skill-mu dengan yang dibutuhkan</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold text-blue-600">{calculateMatchScore()}%</div>
            <div className="text-sm text-gray-500">Match Score</div>
          </div>
        </div>

        <Progress value={calculateMatchScore()} className="h-3 mb-6" />

        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">Skill yang Kamu Miliki:</h3>
          <div className="flex flex-wrap gap-2">
            {commonSkills.map((skill) => (
              <button
                key={skill}
                onClick={() => toggleSkill(skill)}
                className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                  userSkills.includes(skill)
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-medium text-gray-900 mb-2">Required Skills:</h4>
          <div className="flex flex-wrap gap-2">
            {career.requiredSkills.map((skill) => {
              const hasSkill = userSkills.includes(skill.name);
              return (
                <span
                  key={skill.name}
                  className={`px-3 py-1.5 rounded-full text-sm flex items-center gap-1 ${
                    hasSkill
                      ? 'bg-green-100 text-green-700'
                      : skill.priority === 'critical'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {hasSkill ? (
                    <CheckCircle2 className="w-3 h-3" />
                  ) : (
                    <Circle className="w-3 h-3" />
                  )}
                  {skill.name}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      {/* Roadmap Phases */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Learning Roadmap</h2>
        
        {career.roadmap.phases.map((phase, phaseIndex) => (
          <div 
            key={phase.id}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden"
          >
            <button
              onClick={() => setExpandedPhase(expandedPhase === phase.id ? null : phase.id)}
              className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                  {phaseIndex + 1}
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-gray-900">{phase.name}</h3>
                  <p className="text-sm text-gray-500">{phase.duration} • {phase.milestones.length} milestones</p>
                </div>
              </div>
              {expandedPhase === phase.id ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>

            {expandedPhase === phase.id && (
              <div className="px-6 pb-6 border-t border-gray-100">
                <div className="mt-4 space-y-4">
                  {phase.milestones.map((milestone) => {
                    const isCompleted = completedMilestones.includes(milestone.id);
                    
                    return (
                      <div 
                        key={milestone.id}
                        className={`p-4 rounded-xl border transition-all ${
                          isCompleted 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-gray-50 border-gray-200'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <button
                            onClick={() => toggleMilestone(milestone.id)}
                            className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                              isCompleted
                                ? 'bg-green-500 text-white'
                                : 'bg-white border-2 border-gray-300 hover:border-blue-500'
                            }`}
                          >
                            {isCompleted && <CheckCircle2 className="w-3 h-3" />}
                          </button>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium text-gray-500">Week {milestone.week}</span>
                              {isCompleted && (
                                <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                                  Completed
                                </span>
                              )}
                            </div>
                            <h4 className={`font-semibold mb-1 ${isCompleted ? 'text-green-900' : 'text-gray-900'}`}>
                              {milestone.topic}
                            </h4>
                            <p className="text-sm text-gray-600">{milestone.description}</p>

                            {milestone.resources.length > 0 && (
                              <div className="mt-3 space-y-2">
                                <h5 className="text-xs font-medium text-gray-500 uppercase">Learning Resources</h5>
                                {milestone.resources.map((resource) => (
                                  <div 
                                    key={resource.id}
                                    className="flex items-center justify-between p-2 bg-white rounded-lg border border-gray-200"
                                  >
                                    <div className="flex items-center gap-2">
                                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                                        resource.cost === 'free' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                                      }`}>
                                        {resource.type === 'video' ? <Play className="w-4 h-4" /> : <BookOpen className="w-4 h-4" />}
                                      </div>
                                      <div>
                                        <div className="text-sm font-medium text-gray-900">{resource.title}</div>
                                        <div className="text-xs text-gray-500">
                                          {resource.provider} • {resource.duration}
                                        </div>
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <span className={`text-xs px-2 py-1 rounded-full ${
                                        resource.cost === 'free' 
                                          ? 'bg-green-100 text-green-700' 
                                          : 'bg-purple-100 text-purple-700'
                                      }`}>
                                        Free
                                      </span>
                                      <ExternalLink className="w-4 h-4 text-gray-400" />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 flex justify-center">
        <Link href="/jobs">
          <Button className="bg-blue-600 hover:bg-blue-700 rounded-xl px-8">
            Cari Lowongan {career.title}
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default function RoadmapPage() {
  const [selectedCareer, setSelectedCareer] = useState<typeof careerRoles[0] | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />
      
      {selectedCareer ? (
        <RoadmapView career={selectedCareer} onBack={() => setSelectedCareer(null)} />
      ) : (
        <CareerSelection onSelect={setSelectedCareer} />
      )}

      {/* Mobile Bottom Padding */}
      <div className="h-16 md:hidden" />
    </div>
  );
}
