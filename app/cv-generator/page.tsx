'use client';

import { useState, useCallback } from 'react';
import { 
  FileText, 
  Upload, 
  CheckCircle, 
  Sparkles, 
  Download,
  Eye,
  Edit3,
  Trash2,
  Plus,
  GripVertical,
  X,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/layout/Navbar';

interface CVData {
  personalInfo: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  experience: {
    id: string;
    title: string;
    company: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }[];
  education: {
    id: string;
    degree: string;
    school: string;
    location: string;
    startDate: string;
    endDate: string;
    gpa: string;
  }[];
  skills: string[];
  certifications: {
    id: string;
    name: string;
    issuer: string;
    date: string;
  }[];
}

const initialCVData: CVData = {
  personalInfo: {
    fullName: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    portfolio: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  certifications: [],
};

export default function CVGeneratorPage() {
  const [step, setStep] = useState<'upload' | 'processing' | 'edit' | 'preview'>('upload');
  const [cvData, setCVData] = useState<CVData>(initialCVData);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [newSkill, setNewSkill] = useState('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === 'application/pdf') {
      processFile(files[0]);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    setUploadedFile(file);
    setStep('processing');
    
    // Simulate AI processing
    setTimeout(() => {
      // Mock extracted data
      setCVData({
        personalInfo: {
          fullName: 'Ahmad Fajar Nugraha',
          email: 'ahmad.fajar@email.com',
          phone: '+62 812-3456-7890',
          location: 'Jakarta, Indonesia',
          linkedin: 'linkedin.com/in/ahmadfajar',
          portfolio: 'ahmadfajar.dev',
        },
        summary: 'Fresh graduate dengan passion di bidang teknologi dan pengembangan web. Memiliki pengalaman magang sebagai Frontend Developer dan menguasai React, TypeScript, dan modern web technologies.',
        experience: [
          {
            id: '1',
            title: 'Frontend Developer Intern',
            company: 'TechStartup ID',
            location: 'Jakarta',
            startDate: '2025-06',
            endDate: '2025-12',
            current: false,
            description: 'Mengembangkan fitur dashboard menggunakan React dan TypeScript. Berkolaborasi dengan tim design untuk implementasi UI/UX. Meningkatkan performa web hingga 40%.',
          },
        ],
        education: [
          {
            id: '1',
            degree: 'S1 Teknik Informatika',
            school: 'Universitas Indonesia',
            location: 'Depok',
            startDate: '2021',
            endDate: '2025',
            gpa: '3.75',
          },
        ],
        skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Git', 'Figma', 'Node.js'],
        certifications: [
          {
            id: '1',
            name: 'Meta Frontend Developer Certificate',
            issuer: 'Coursera',
            date: '2024',
          },
        ],
      });
      setStep('edit');
    }, 3000);
  };

  const addExperience = () => {
    setCVData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: Date.now().toString(),
          title: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          current: false,
          description: '',
        },
      ],
    }));
  };

  const removeExperience = (id: string) => {
    setCVData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id),
    }));
  };

  const addEducation = () => {
    setCVData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: Date.now().toString(),
          degree: '',
          school: '',
          location: '',
          startDate: '',
          endDate: '',
          gpa: '',
        },
      ],
    }));
  };

  const removeEducation = (id: string) => {
    setCVData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id),
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !cvData.skills.includes(newSkill.trim())) {
      setCVData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skill: string) => {
    setCVData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill),
    }));
  };

  const addCertification = () => {
    setCVData(prev => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: Date.now().toString(),
          name: '',
          issuer: '',
          date: '',
        },
      ],
    }));
  };

  const removeCertification = (id: string) => {
    setCVData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(cert => cert.id !== id),
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-orange-600" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">CV Generator</h1>
          </div>
          <p className="text-gray-600">Upload CV lama atau resume, dan AI akan mengisi form secara otomatis.</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 mb-8">
          {[
            { key: 'upload', label: 'Upload', icon: Upload },
            { key: 'processing', label: 'AI Processing', icon: Sparkles },
            { key: 'edit', label: 'Edit Data', icon: Edit3 },
            { key: 'preview', label: 'Preview', icon: Eye },
          ].map((s, index) => {
            const Icon = s.icon;
            const isActive = s.key === step;
            const isPast = ['upload', 'processing', 'edit', 'preview'].indexOf(step) > index;
            
            return (
              <div key={s.key} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isActive ? 'bg-orange-500 text-white' : 
                  isPast ? 'bg-green-500 text-white' : 
                  'bg-gray-200 text-gray-500'
                }`}>
                  {isPast ? <CheckCircle className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <span className={`text-sm font-medium ${isActive ? 'text-orange-600' : 'text-gray-500'}`}>
                  {s.label}
                </span>
                {index < 3 && <div className="w-8 h-0.5 bg-gray-200" />}
              </div>
            );
          })}
        </div>

        {/* Upload Step */}
        {step === 'upload' && (
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                isDragging 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-300 hover:border-orange-400 hover:bg-orange-50/50'
              }`}
            >
              <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Upload className="w-8 h-8 text-orange-600" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Upload Resume / CV
              </h3>
              <p className="text-gray-600 mb-6">
                Drag & drop file PDF di sini, atau klik untuk memilih file
              </p>
              
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload">
                <Button asChild className="bg-orange-500 hover:bg-orange-600 rounded-xl">
                  <span>Pilih File PDF</span>
                </Button>
              </label>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-500">
                <AlertCircle className="w-4 h-4" />
                <span>Format yang didukung: PDF (maks. 5MB)</span>
              </div>
            </div>

            <div className="mt-8 text-center">
              <p className="text-gray-500 mb-4">Atau mulai dari awal</p>
              <Button 
                variant="outline" 
                className="rounded-xl"
                onClick={() => setStep('edit')}
              >
                <Plus className="w-4 h-4 mr-2" />
                Buat CV Baru
              </Button>
            </div>
          </div>
        )}

        {/* Processing Step */}
        {step === 'processing' && (
          <div className="bg-white rounded-2xl p-12 shadow-sm border border-gray-100 text-center">
            <div className="w-20 h-20 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-pulse">
              <Sparkles className="w-10 h-10 text-orange-600" />
            </div>
            
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              AI sedang memproses CV kamu...
            </h3>
            <p className="text-gray-600 mb-6">
              Mengekstrak informasi dari {uploadedFile?.name}
            </p>

            <div className="flex items-center justify-center gap-2">
              <Loader2 className="w-5 h-5 text-orange-500 animate-spin" />
              <span className="text-orange-600 font-medium">Menganalisis dokumen...</span>
            </div>

            <div className="mt-8 max-w-md mx-auto">
              <div className="space-y-3 text-left">
                {['Membaca struktur dokumen', 'Mengidentifikasi bagian CV', 'Mengekstrak informasi pribadi', 'Mengekstrak pengalaman kerja'].map((task, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="text-sm text-gray-600">{task}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3">
                  <Loader2 className="w-4 h-4 text-orange-500 animate-spin" />
                  <span className="text-sm text-gray-900 font-medium">Memvalidasi data...</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Edit Step */}
        {step === 'edit' && (
          <div className="space-y-6">
            {/* Personal Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-bold">1</span>
                </div>
                Informasi Pribadi
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                  <Input
                    value={cvData.personalInfo.fullName}
                    onChange={(e) => setCVData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, fullName: e.target.value }
                    }))}
                    placeholder="Ahmad Fajar Nugraha"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <Input
                    type="email"
                    value={cvData.personalInfo.email}
                    onChange={(e) => setCVData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, email: e.target.value }
                    }))}
                    placeholder="ahmad@email.com"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">No. Telepon</label>
                  <Input
                    value={cvData.personalInfo.phone}
                    onChange={(e) => setCVData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, phone: e.target.value }
                    }))}
                    placeholder="+62 812-3456-7890"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi</label>
                  <Input
                    value={cvData.personalInfo.location}
                    onChange={(e) => setCVData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, location: e.target.value }
                    }))}
                    placeholder="Jakarta, Indonesia"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
                  <Input
                    value={cvData.personalInfo.linkedin}
                    onChange={(e) => setCVData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, linkedin: e.target.value }
                    }))}
                    placeholder="linkedin.com/in/username"
                    className="rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Portfolio/Website</label>
                  <Input
                    value={cvData.personalInfo.portfolio}
                    onChange={(e) => setCVData(prev => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, portfolio: e.target.value }
                    }))}
                    placeholder="yourwebsite.com"
                    className="rounded-xl"
                  />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-bold">2</span>
                </div>
                Ringkasan Profil
              </h3>
              
              <textarea
                value={cvData.summary}
                onChange={(e) => setCVData(prev => ({ ...prev, summary: e.target.value }))}
                placeholder="Ceritakan tentang dirimu, keahlian, dan tujuan karirmu..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
              />
            </div>

            {/* Experience */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-bold">3</span>
                  </div>
                  Pengalaman Kerja
                </h3>
                <Button variant="outline" size="sm" className="rounded-xl" onClick={addExperience}>
                  <Plus className="w-4 h-4 mr-1" /> Tambah
                </Button>
              </div>
              
              <div className="space-y-4">
                {cvData.experience.map((exp, index) => (
                  <div key={exp.id} className="border border-gray-200 rounded-xl p-4 relative group">
                    <button
                      onClick={() => removeExperience(exp.id)}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="flex items-center gap-2 mb-3 text-gray-400">
                      <GripVertical className="w-4 h-4" />
                      <span className="text-sm font-medium">Pengalaman {index + 1}</span>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-3">
                      <Input
                        value={exp.title}
                        onChange={(e) => {
                          const newExp = [...cvData.experience];
                          newExp[index].title = e.target.value;
                          setCVData(prev => ({ ...prev, experience: newExp }));
                        }}
                        placeholder="Posisi/Jabatan"
                        className="rounded-xl"
                      />
                      <Input
                        value={exp.company}
                        onChange={(e) => {
                          const newExp = [...cvData.experience];
                          newExp[index].company = e.target.value;
                          setCVData(prev => ({ ...prev, experience: newExp }));
                        }}
                        placeholder="Nama Perusahaan"
                        className="rounded-xl"
                      />
                      <Input
                        value={exp.location}
                        onChange={(e) => {
                          const newExp = [...cvData.experience];
                          newExp[index].location = e.target.value;
                          setCVData(prev => ({ ...prev, experience: newExp }));
                        }}
                        placeholder="Lokasi"
                        className="rounded-xl"
                      />
                      <div className="flex gap-2">
                        <Input
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => {
                            const newExp = [...cvData.experience];
                            newExp[index].startDate = e.target.value;
                            setCVData(prev => ({ ...prev, experience: newExp }));
                          }}
                          className="rounded-xl"
                        />
                        <Input
                          type="month"
                          value={exp.endDate}
                          onChange={(e) => {
                            const newExp = [...cvData.experience];
                            newExp[index].endDate = e.target.value;
                            setCVData(prev => ({ ...prev, experience: newExp }));
                          }}
                          className="rounded-xl"
                          disabled={exp.current}
                        />
                      </div>
                    </div>
                    <textarea
                      value={exp.description}
                      onChange={(e) => {
                        const newExp = [...cvData.experience];
                        newExp[index].description = e.target.value;
                        setCVData(prev => ({ ...prev, experience: newExp }));
                      }}
                      placeholder="Deskripsi pekerjaan dan pencapaian..."
                      rows={3}
                      className="w-full mt-3 px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none text-sm"
                    />
                  </div>
                ))}
                
                {cvData.experience.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p>Belum ada pengalaman kerja</p>
                    <Button variant="link" className="text-orange-600" onClick={addExperience}>
                      + Tambah pengalaman pertama
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-bold">4</span>
                  </div>
                  Pendidikan
                </h3>
                <Button variant="outline" size="sm" className="rounded-xl" onClick={addEducation}>
                  <Plus className="w-4 h-4 mr-1" /> Tambah
                </Button>
              </div>
              
              <div className="space-y-4">
                {cvData.education.map((edu, index) => (
                  <div key={edu.id} className="border border-gray-200 rounded-xl p-4 relative group">
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="absolute top-2 right-2 p-1 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    
                    <div className="grid md:grid-cols-2 gap-3">
                      <Input
                        value={edu.degree}
                        onChange={(e) => {
                          const newEdu = [...cvData.education];
                          newEdu[index].degree = e.target.value;
                          setCVData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="Gelar/Jurusan"
                        className="rounded-xl"
                      />
                      <Input
                        value={edu.school}
                        onChange={(e) => {
                          const newEdu = [...cvData.education];
                          newEdu[index].school = e.target.value;
                          setCVData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="Nama Institusi"
                        className="rounded-xl"
                      />
                      <Input
                        value={edu.location}
                        onChange={(e) => {
                          const newEdu = [...cvData.education];
                          newEdu[index].location = e.target.value;
                          setCVData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="Lokasi"
                        className="rounded-xl"
                      />
                      <div className="flex gap-2">
                        <Input
                          value={edu.startDate}
                          onChange={(e) => {
                            const newEdu = [...cvData.education];
                            newEdu[index].startDate = e.target.value;
                            setCVData(prev => ({ ...prev, education: newEdu }));
                          }}
                          placeholder="Tahun Mulai"
                          className="rounded-xl"
                        />
                        <Input
                          value={edu.endDate}
                          onChange={(e) => {
                            const newEdu = [...cvData.education];
                            newEdu[index].endDate = e.target.value;
                            setCVData(prev => ({ ...prev, education: newEdu }));
                          }}
                          placeholder="Tahun Lulus"
                          className="rounded-xl"
                        />
                      </div>
                      <Input
                        value={edu.gpa}
                        onChange={(e) => {
                          const newEdu = [...cvData.education];
                          newEdu[index].gpa = e.target.value;
                          setCVData(prev => ({ ...prev, education: newEdu }));
                        }}
                        placeholder="IPK (opsional)"
                        className="rounded-xl"
                      />
                    </div>
                  </div>
                ))}
                
                {cvData.education.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <p>Belum ada data pendidikan</p>
                    <Button variant="link" className="text-orange-600" onClick={addEducation}>
                      + Tambah pendidikan
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-sm font-bold">5</span>
                </div>
                Keahlian
              </h3>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {cvData.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm"
                  >
                    {skill}
                    <button
                      onClick={() => removeSkill(skill)}
                      className="hover:text-orange-900"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Input
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="Tambah keahlian baru..."
                  className="rounded-xl"
                />
                <Button onClick={addSkill} className="bg-orange-500 hover:bg-orange-600 rounded-xl">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-sm font-bold">6</span>
                  </div>
                  Sertifikasi
                </h3>
                <Button variant="outline" size="sm" className="rounded-xl" onClick={addCertification}>
                  <Plus className="w-4 h-4 mr-1" /> Tambah
                </Button>
              </div>
              
              <div className="space-y-3">
                {cvData.certifications.map((cert, index) => (
                  <div key={cert.id} className="flex items-center gap-3 group">
                    <Input
                      value={cert.name}
                      onChange={(e) => {
                        const newCerts = [...cvData.certifications];
                        newCerts[index].name = e.target.value;
                        setCVData(prev => ({ ...prev, certifications: newCerts }));
                      }}
                      placeholder="Nama Sertifikasi"
                      className="rounded-xl flex-1"
                    />
                    <Input
                      value={cert.issuer}
                      onChange={(e) => {
                        const newCerts = [...cvData.certifications];
                        newCerts[index].issuer = e.target.value;
                        setCVData(prev => ({ ...prev, certifications: newCerts }));
                      }}
                      placeholder="Penerbit"
                      className="rounded-xl w-40"
                    />
                    <Input
                      value={cert.date}
                      onChange={(e) => {
                        const newCerts = [...cvData.certifications];
                        newCerts[index].date = e.target.value;
                        setCVData(prev => ({ ...prev, certifications: newCerts }));
                      }}
                      placeholder="Tahun"
                      className="rounded-xl w-24"
                    />
                    <button
                      onClick={() => removeCertification(cert.id)}
                      className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
                
                {cvData.certifications.length === 0 && (
                  <div className="text-center py-6 text-gray-500 text-sm">
                    Belum ada sertifikasi
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              <Button variant="outline" className="rounded-xl" onClick={() => setStep('upload')}>
                Upload Ulang
              </Button>
              <Button className="bg-orange-500 hover:bg-orange-600 rounded-xl" onClick={() => setStep('preview')}>
                <Eye className="w-4 h-4 mr-2" />
                Preview CV
              </Button>
            </div>
          </div>
        )}

        {/* Preview Step */}
        {step === 'preview' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <Button variant="outline" className="rounded-xl" onClick={() => setStep('edit')}>
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Lagi
              </Button>
              <Button className="bg-orange-500 hover:bg-orange-600 rounded-xl">
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </div>

            {/* CV Preview */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 max-w-3xl mx-auto">
              {/* Header */}
              <div className="text-center border-b border-gray-200 pb-6 mb-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{cvData.personalInfo.fullName || 'Nama Lengkap'}</h1>
                <div className="flex flex-wrap justify-center gap-3 text-sm text-gray-600">
                  {cvData.personalInfo.email && <span>{cvData.personalInfo.email}</span>}
                  {cvData.personalInfo.phone && <span>• {cvData.personalInfo.phone}</span>}
                  {cvData.personalInfo.location && <span>• {cvData.personalInfo.location}</span>}
                </div>
                <div className="flex flex-wrap justify-center gap-3 text-sm text-blue-600 mt-2">
                  {cvData.personalInfo.linkedin && <span>{cvData.personalInfo.linkedin}</span>}
                  {cvData.personalInfo.portfolio && <span>• {cvData.personalInfo.portfolio}</span>}
                </div>
              </div>

              {/* Summary */}
              {cvData.summary && (
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-2 border-b border-gray-200 pb-1">Ringkasan</h2>
                  <p className="text-gray-700 text-sm leading-relaxed">{cvData.summary}</p>
                </div>
              )}

              {/* Experience */}
              {cvData.experience.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">Pengalaman Kerja</h2>
                  <div className="space-y-4">
                    {cvData.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                            <p className="text-gray-600 text-sm">{exp.company} • {exp.location}</p>
                          </div>
                          <span className="text-gray-500 text-sm">{exp.startDate} - {exp.current ? 'Sekarang' : exp.endDate}</span>
                        </div>
                        <p className="text-gray-700 text-sm mt-2 leading-relaxed">{exp.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Education */}
              {cvData.education.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">Pendidikan</h2>
                  <div className="space-y-3">
                    {cvData.education.map((edu) => (
                      <div key={edu.id} className="flex justify-between">
                        <div>
                          <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                          <p className="text-gray-600 text-sm">{edu.school} • {edu.location}</p>
                          {edu.gpa && <p className="text-gray-500 text-sm">IPK: {edu.gpa}</p>}
                        </div>
                        <span className="text-gray-500 text-sm">{edu.startDate} - {edu.endDate}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {cvData.skills.length > 0 && (
                <div className="mb-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">Keahlian</h2>
                  <div className="flex flex-wrap gap-2">
                    {cvData.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {cvData.certifications.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3 border-b border-gray-200 pb-1">Sertifikasi</h2>
                  <div className="space-y-2">
                    {cvData.certifications.map((cert) => (
                      <div key={cert.id} className="flex justify-between text-sm">
                        <span className="text-gray-900">{cert.name} - <span className="text-gray-600">{cert.issuer}</span></span>
                        <span className="text-gray-500">{cert.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Padding */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
