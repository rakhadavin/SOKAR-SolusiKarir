'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Clock, 
  Bookmark, 
  Briefcase,
  CheckCircle2,
  AlertCircle,
  Filter,
  Star,
  TrendingUp,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import { cn } from '@/lib/utils';

// Job data
const jobListings = [
  {
    id: '1',
    title: 'Junior Frontend Developer',
    company: { name: 'TechStartup ID', rating: 4.5 },
    location: { city: 'Jakarta', type: 'Remote' },
    salary: { min: 7000000, max: 10000000, period: 'month' },
    requirements: {
      experience: '0-2 tahun',
      skills: [
        { name: 'HTML/CSS', level: 'required' },
        { name: 'JavaScript', level: 'required' },
        { name: 'React', level: 'required' },
        { name: 'TypeScript', level: 'preferred' },
      ]
    },
    tags: ['entry_friendly', 'remote'],
    description: 'Membangun user interface untuk web applications menggunakan React dan TypeScript.',
    benefits: ['Health Insurance', 'Remote Work', 'Learning Budget']
  },
  {
    id: '2',
    title: 'Data Analyst Intern',
    company: { name: 'Gojek', rating: 4.7 },
    location: { city: 'Jakarta', type: 'Hybrid' },
    salary: { min: 5000000, max: 7000000, period: 'month' },
    requirements: {
      experience: '0-1 tahun',
      skills: [
        { name: 'SQL', level: 'required' },
        { name: 'Python', level: 'required' },
        { name: 'Excel', level: 'required' },
        { name: 'Tableau', level: 'preferred' },
      ]
    },
    tags: ['entry_friendly', 'unicorn'],
    description: 'Menganalisis data bisnis untuk memberikan actionable insights.',
    benefits: ['Meal Allowance', 'Transport', 'Mentorship Program']
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    company: { name: 'Tokopedia', rating: 4.6 },
    location: { city: 'Jakarta', type: 'On-site' },
    salary: { min: 8000000, max: 12000000, period: 'month' },
    requirements: {
      experience: '1-3 tahun',
      skills: [
        { name: 'Figma', level: 'required' },
        { name: 'User Research', level: 'required' },
        { name: 'Prototyping', level: 'required' },
        { name: 'Design Systems', level: 'preferred' },
      ]
    },
    tags: ['unicorn'],
    description: 'Merancang user experience yang intuitif untuk aplikasi e-commerce.',
    benefits: ['Health Insurance', 'Stock Options', 'Wellness Program']
  },
  {
    id: '4',
    title: 'Backend Developer',
    company: { name: 'Bukalapak', rating: 4.4 },
    location: { city: 'Jakarta', type: 'Hybrid' },
    salary: { min: 10000000, max: 15000000, period: 'month' },
    requirements: {
      experience: '1-3 tahun',
      skills: [
        { name: 'Go', level: 'required' },
        { name: 'PostgreSQL', level: 'required' },
        { name: 'Docker', level: 'required' },
        { name: 'Kubernetes', level: 'preferred' },
      ]
    },
    tags: ['unicorn'],
    description: 'Membangun dan maintain backend services untuk platform e-commerce.',
    benefits: ['Health Insurance', 'Remote Work', 'Learning Budget']
  },
  {
    id: '5',
    title: 'Product Management Intern',
    company: { name: 'Shopee', rating: 4.3 },
    location: { city: 'Jakarta', type: 'On-site' },
    salary: { min: 5000000, max: 8000000, period: 'month' },
    requirements: {
      experience: '0-1 tahun',
      skills: [
        { name: 'Analytics', level: 'required' },
        { name: 'Communication', level: 'required' },
        { name: 'SQL', level: 'preferred' },
      ]
    },
    tags: ['entry_friendly', 'unicorn'],
    description: 'Membantu product team dalam riset dan development fitur baru.',
    benefits: ['Meal Allowance', 'Mentorship', 'Career Development']
  },
  {
    id: '6',
    title: 'Quality Assurance Engineer',
    company: { name: 'Traveloka', rating: 4.5 },
    location: { city: 'Jakarta', type: 'Remote' },
    salary: { min: 7000000, max: 11000000, period: 'month' },
    requirements: {
      experience: '0-2 tahun',
      skills: [
        { name: 'Manual Testing', level: 'required' },
        { name: 'Automation Testing', level: 'preferred' },
        { name: 'SQL', level: 'preferred' },
      ]
    },
    tags: ['entry_friendly', 'remote', 'unicorn'],
    description: 'Memastikan kualitas produk melalui testing manual dan otomatis.',
    benefits: ['Health Insurance', 'Remote Work', 'Travel Benefits']
  },
];

// User skills (simulated)
const userSkills = ['HTML/CSS', 'JavaScript', 'React', 'SQL', 'Excel'];

// Match Score Badge Component
function MatchScoreBadge({ score }: { score: number }) {
  let color = 'bg-red-100 text-red-700';
  let label = 'Low Match';
  
  if (score >= 80) {
    color = 'bg-green-100 text-green-700';
    label = 'Strong Match';
  } else if (score >= 60) {
    color = 'bg-blue-100 text-blue-700';
    label = 'Good Match';
  } else if (score >= 40) {
    color = 'bg-yellow-100 text-yellow-700';
    label = 'Fair Match';
  }

  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${color}`}>
      <TrendingUp className="w-3 h-3" />
      {score}% {label}
    </div>
  );
}

// Job Card Component
function JobCard({ 
  job, 
  matchScore, 
  isSaved, 
  onSave, 
  onApply 
}: { 
  job: typeof jobListings[0];
  matchScore: number;
  isSaved: boolean;
  onSave: () => void;
  onApply: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  const formatSalary = (salary: typeof job.salary) => {
    const format = (n: number) => `Rp ${(n / 1000000).toFixed(0)}jt`;
    return `${format(salary.min)} - ${format(salary.max)}/${salary.period === 'month' ? 'bulan' : 'tahun'}`;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
              {job.company.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-bold text-gray-900">{job.title}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span>{job.company.name}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span>{job.company.rating}</span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSave();
            }}
            className={`p-2 rounded-full transition-colors ${
              isSaved ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
          >
            <Bookmark className={cn("w-5 h-5", isSaved && "fill-current")} />
          </button>
        </div>

        <div className="mb-4">
          <MatchScoreBadge score={matchScore} />
          {matchScore >= 60 && (
            <span className="ml-2 text-xs text-green-600 font-medium">
              ✓ Kamu memenuhi syarat utama
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{job.location.city} • {job.location.type}</span>
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="w-4 h-4" />
            <span>{formatSalary(job.salary)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{job.requirements.experience}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.includes('entry_friendly') && (
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
              🌱 Entry-Friendly
            </span>
          )}
          {job.tags.includes('unicorn') && (
            <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full font-medium">
              🦄 Unicorn
            </span>
          )}
          {job.tags.includes('remote') && (
            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
              🏠 Remote
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {job.requirements.skills.slice(0, 4).map((skill) => (
            <span
              key={skill.name}
              className={`px-2 py-1 rounded-full text-xs ${
                userSkills.includes(skill.name)
                  ? 'bg-green-100 text-green-700'
                  : skill.level === 'required'
                  ? 'bg-gray-100 text-gray-700'
                  : 'bg-gray-50 text-gray-500'
              }`}
            >
              {skill.name}
              {skill.level === 'preferred' && ' (preferred)'}
            </span>
          ))}
        </div>
      </div>

      {showDetails && (
        <div className="px-6 pb-4 border-t border-gray-100 pt-4">
          <h4 className="font-semibold text-gray-900 mb-2">Deskripsi Pekerjaan</h4>
          <p className="text-gray-600 text-sm mb-4">{job.description}</p>
          
          <h4 className="font-semibold text-gray-900 mb-2">Benefits</h4>
          <div className="flex flex-wrap gap-2 mb-4">
            {job.benefits.map((benefit) => (
              <span key={benefit} className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">
                {benefit}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="px-6 py-4 bg-gray-50 flex items-center justify-between">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="text-sm text-gray-600 hover:text-blue-600 font-medium"
        >
          {showDetails ? 'Sembunyikan Detail' : 'Lihat Detail'}
        </button>
        
        <Button 
          onClick={onApply}
          className="bg-blue-600 hover:bg-blue-700 rounded-xl"
        >
          Apply Now
        </Button>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [savedJobs, setSavedJobs] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'saved'>('all');

  const toggleSaveJob = (jobId: string) => {
    setSavedJobs(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const calculateMatchScore = (job: typeof jobListings[0]): number => {
    const requiredSkills = job.requirements.skills.filter(s => s.level === 'required');
    if (requiredSkills.length === 0) return 100;
    
    const matches = requiredSkills.filter(skill => 
      userSkills.includes(skill.name)
    ).length;
    
    return Math.round((matches / requiredSkills.length) * 100);
  };

  const filteredJobs = jobListings.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.name.toLowerCase().includes(search.toLowerCase());
    
    if (filter === 'saved') return matchesSearch && savedJobs.includes(job.id);
    
    return matchesSearch;
  }).map(job => ({
    ...job,
    matchScore: calculateMatchScore(job),
  })).sort((a, b) => b.matchScore - a.matchScore);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Portal</h1>
          <p className="text-gray-600">
            Temukan pekerjaan entry-level yang sesuai dengan skill dan karir goal-mu
          </p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl p-4 border border-gray-200 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari posisi atau perusahaan..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'saved'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 rounded-xl font-medium transition-colors ${
                    filter === f
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f === 'all' && 'Semua'}
                  {f === 'saved' && `Tersimpan (${savedJobs.length})`}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-gray-100 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              <span>{filteredJobs.filter(j => j.matchScore >= 80).length} Strong Match</span>
            </div>
            <div className="flex items-center gap-1">
              <AlertCircle className="w-4 h-4 text-yellow-500" />
              <span>{filteredJobs.filter(j => j.tags.includes('entry_friendly')).length} Entry-Friendly</span>
            </div>
            <div className="flex items-center gap-1">
              <Briefcase className="w-4 h-4 text-blue-500" />
              <span>{jobListings.length} Total Jobs</span>
            </div>
          </div>
        </div>

        {/* Job Listings */}
        <div className="space-y-4">
          {filteredJobs.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-gray-200">
              <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Tidak ada lowongan ditemukan</h3>
              <p className="text-gray-600">Coba ubah kata kunci pencarian atau filter</p>
            </div>
          ) : (
            filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                matchScore={job.matchScore}
                isSaved={savedJobs.includes(job.id)}
                onSave={() => toggleSaveJob(job.id)}
                onApply={() => alert(`Applied to ${job.title} at ${job.company.name}!`)}
              />
            ))
          )}
        </div>

        {/* CTA to Roadmap */}
        <div className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white text-center">
          <h3 className="text-xl font-bold mb-2">
            Ingin meningkatkan match score?
          </h3>
          <p className="text-blue-100 mb-4">
            Ikuti roadmap skill untuk menjadi kandidat yang lebih kuat
          </p>
          <Link href="/roadmap">
            <Button variant="secondary" className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl">
              Lihat Skill Roadmap
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Bottom Padding */}
      <div className="h-16 md:hidden" />
    </div>
  );
}
