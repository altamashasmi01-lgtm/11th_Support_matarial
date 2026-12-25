import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Scale, 
  Activity, 
  BookMarked, 
  Book, 
  FileText, 
  Download, 
  ChevronRight, 
  GraduationCap, 
  ExternalLink, 
  X, 
  FileUp, 
  Eye, 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Moon, 
  Sun,
  CheckCircle2
} from 'lucide-react';
import { savePDF, getPDF } from './utils/db';

interface SubjectInfo {
  id: string;
  nameEn: string;
  nameHi: string;
  code: string;
  iconName: string;
  descriptionEn: string;
  descriptionHi: string;
  defaultPdfName: string;
  colorScheme: {
    bg: string;
    text: string;
    border: string;
    badge: string;
    accent: string;
  };
}

const SUBJECTS: SubjectInfo[] = [
  {
    id: 'history',
    nameEn: 'History',
    nameHi: 'इतिहास',
    code: 'HIST-11',
    iconName: 'BookOpen',
    descriptionEn: 'Themes in World History: From the Beginning of Time to Paths to Modernization.',
    descriptionHi: 'विश्व इतिहास के कुछ विषय: समय की शुरुआत से लेकर आधुनिकीकरण के रास्ते तक।',
    defaultPdfName: 'Class_11_History_Support_Material.pdf',
    colorScheme: {
      bg: 'bg-amber-50 dark:bg-amber-950/30',
      text: 'text-amber-900 dark:text-amber-200',
      border: 'border-amber-200 dark:border-amber-800/60',
      badge: 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300',
      accent: 'bg-amber-600 hover:bg-amber-700 text-white'
    }
  },
  {
    id: 'pol-sci',
    nameEn: 'Political Science',
    nameHi: 'राजनीति विज्ञान',
    code: 'POL-11',
    iconName: 'Scale',
    descriptionEn: 'Indian Constitution at Work & Political Theory: Rights, Democracy, Legislature, and Executive.',
    descriptionHi: 'भारत का संविधान: सिद्धांत और व्यवहार तथा राजनीतिक सिद्धांत।',
    defaultPdfName: 'Class_11_Political_Science_Support_Material.pdf',
    colorScheme: {
      bg: 'bg-blue-50 dark:bg-blue-950/30',
      text: 'text-blue-900 dark:text-blue-200',
      border: 'border-blue-200 dark:border-blue-800/60',
      badge: 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300',
      accent: 'bg-blue-600 hover:bg-blue-700 text-white'
    }
  },
  {
    id: 'physical-ed',
    nameEn: 'Physical Education',
    nameHi: 'शारीरिक शिक्षा',
    code: 'PE-11',
    iconName: 'Activity',
    descriptionEn: 'Changing Trends & Career in PE, Olympic Value Education, Physical Fitness, and Kinesiology.',
    descriptionHi: 'शारीरिक शिक्षा में बदलते रुझान और करियर, ओलंपिक मूल्य शिक्षा, शारीरिक पुष्टि और स्वास्थ्य।',
    defaultPdfName: 'Class_11_Physical_Education_Support_Material.pdf',
    colorScheme: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/30',
      text: 'text-emerald-900 dark:text-emerald-200',
      border: 'border-emerald-200 dark:border-emerald-800/60',
      badge: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300',
      accent: 'bg-emerald-600 hover:bg-emerald-700 text-white'
    }
  },
  {
    id: 'hindi',
    nameEn: 'Hindi (Core/Elective)',
    nameHi: 'हिंदी (आरोह / वितान)',
    code: 'HIN-11',
    iconName: 'BookMarked',
    descriptionEn: 'Official CBSE Support Material for Aroh (आरोह) and Vitan (वितान) textbooks, grammar, and creative writing.',
    descriptionHi: 'आरोह भाग-1, वितान भाग-1, व्याकरण और रचनात्मक लेखन के लिए आधिकारिक समर्थन सामग्री।',
    defaultPdfName: 'Class_11_Hindi_Support_Material.pdf',
    colorScheme: {
      bg: 'bg-purple-50 dark:bg-purple-950/30',
      text: 'text-purple-900 dark:text-purple-200',
      border: 'border-purple-200 dark:border-purple-800/60',
      badge: 'bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300',
      accent: 'bg-purple-600 hover:bg-purple-700 text-white'
    }
  },
  {
    id: 'sanskrit',
    nameEn: 'Sanskrit',
    nameHi: 'संस्कृत',
    code: 'SAN-11',
    iconName: 'Book',
    descriptionEn: 'Official CBSE Support Material for Bhaswati (भास्वती प्रथम भाग) and Shashwati (शाश्वती प्रथम भाग) textbooks.',
    descriptionHi: 'भास्वती प्रथम भाग, शाश्वती प्रथम भाग, व्याकरण और अनुवाद के लिए आधिकारिक समर्थन सामग्री।',
    defaultPdfName: 'Class_11_Sanskrit_Support_Material.pdf',
    colorScheme: {
      bg: 'bg-rose-50 dark:bg-rose-950/30',
      text: 'text-rose-900 dark:text-rose-200',
      border: 'border-rose-200 dark:border-rose-800/60',
      badge: 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300',
      accent: 'bg-rose-600 hover:bg-rose-700 text-white'
    }
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('history');
  
  // Admin & Security State
  const [isAdminUnlocked, setIsAdminUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('kaksha11_admin_unlocked') === 'true';
    } catch {
      return false;
    }
  });
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [adminPinInput, setAdminPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Uploaded PDFs (SubjectId -> { name, url })
  const [subjectPdfs, setSubjectPdfs] = useState<Record<string, { name: string; url: string }>>({});
  const [loadingPdfs, setLoadingPdfs] = useState(true);

  // Upload Modal State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadSubjectId, setUploadSubjectId] = useState('history');
  const [uploadingPdf, setUploadingPdf] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('kaksha11_admin_unlocked', isAdminUnlocked ? 'true' : 'false');
    } catch {}
  }, [isAdminUnlocked]);

  // Load PDFs from IndexedDB on boot
  useEffect(() => {
    async function loadAllPdfs() {
      setLoadingPdfs(true);
      const pdfMap: Record<string, { name: string; url: string }> = {};
      for (const subj of SUBJECTS) {
        const res = await getPDF(subj.id);
        if (res) {
          pdfMap[subj.id] = res;
        }
      }
      setSubjectPdfs(pdfMap);
      setLoadingPdfs(false);
    }
    loadAllPdfs();
  }, []);

  const currentSubject = SUBJECTS.find(s => s.id === selectedSubjectId) || SUBJECTS[0];
  const currentPdf = subjectPdfs[selectedSubjectId];

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPinInput.trim() === 'Allah ta\'ala') {
      setIsAdminUnlocked(true);
      setIsPinModalOpen(false);
      setAdminPinInput('');
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const handlePdfFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isAdminUnlocked) {
      alert('Admin lock is active! Only the teacher/creator can upload or update PDFs.');
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Please upload a valid PDF file (.pdf)');
      return;
    }

    setUploadingPdf(true);
    try {
      const url = await savePDF(uploadSubjectId, file);
      setSubjectPdfs(prev => ({
        ...prev,
        [uploadSubjectId]: { name: file.name, url }
      }));
      setUploadingPdf(false);
      setIsUploadModalOpen(false);
      alert(`Official PDF "${file.name}" uploaded successfully for ${SUBJECTS.find(s => s.id === uploadSubjectId)?.nameEn}!`);
      setSelectedSubjectId(uploadSubjectId);
    } catch (err) {
      setUploadingPdf(false);
      alert('Failed to save large PDF file. Please try again.');
    }
  };

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen': return <BookOpen className="w-5 h-5" />;
      case 'Scale': return <Scale className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'BookMarked': return <BookMarked className="w-5 h-5" />;
      default: return <Book className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Top Bar Contract (3 Zones) */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                CBSE 11th Class Support Hub
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Secure Official PDF Library (Read-Only)</p>
            </div>
          </div>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            {SUBJECTS.map(subj => {
              const hasPdf = !!subjectPdfs[subj.id];
              return (
                <button
                  key={subj.id}
                  onClick={() => setSelectedSubjectId(subj.id)}
                  className={`transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 flex items-center gap-1.5 ${
                    selectedSubjectId === subj.id
                      ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-semibold'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {subj.nameEn}
                  {hasPdf && <span className="w-2 h-2 rounded-full bg-emerald-500" title="PDF Available"></span>}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary Action / Admin Lock Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            {isAdminUnlocked ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsUploadModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors whitespace-nowrap shadow-sm"
                >
                  <FileUp className="w-4 h-4" />
                  Upload PDF
                </button>
                <button
                  onClick={() => setIsAdminUnlocked(false)}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg"
                  title="Lock Admin Mode"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Admin Locked
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsPinModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap"
                title="Teacher / Creator Login"
              >
                <Lock className="w-3.5 h-3.5" />
                Teacher Login
              </button>
            )}

            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Official CBSE Resource Banner */}
      <div className="bg-indigo-600 text-white py-2 px-6 text-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded text-[10px]">Secure PDF Library</span>
          <span className="truncate">Official Class 11 Support Material PDFs in Read-Only Mode. Protected against unauthorized edits.</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-indigo-200">Mode: Read-Only for Students</span>
        </div>
      </div>

      {/* Mobile Subject Bar */}
      <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-2.5 flex items-center gap-2 overflow-x-auto scrollbar-none">
        {SUBJECTS.map(subj => (
          <button
            key={subj.id}
            onClick={() => setSelectedSubjectId(subj.id)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors ${
              selectedSubjectId === subj.id
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {subj.nameEn}
          </button>
        ))}
      </div>

      {/* Main Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Subject Header Banner */}
        <div className={`p-6 rounded-2xl border ${currentSubject.colorScheme.bg} ${currentSubject.colorScheme.border} mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6`}>
          <div className="flex items-start gap-4">
            <div className={`p-3.5 rounded-xl ${currentSubject.colorScheme.badge}`}>
              {getSubjectIcon(currentSubject.iconName)}
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                <span>Subject Code: {currentSubject.code}</span>
                <span aria-hidden="true">·</span>
                <span>Official CBSE Support Material</span>
                {currentPdf && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      PDF Loaded: {currentPdf.name}
                    </span>
                  </>
                )}
              </div>
              <h2 className={`text-2xl font-bold ${currentSubject.colorScheme.text}`}>
                {currentSubject.nameEn} <span className="font-normal opacity-80">({currentSubject.nameHi})</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
                {currentSubject.descriptionEn}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 w-full md:w-auto justify-end shrink-0">
            {currentPdf ? (
              <a
                href={currentPdf.url}
                download={currentPdf.name}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl shadow-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                Download Official PDF ({currentPdf.name})
              </a>
            ) : (
              <div className="text-xs text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-950/50 px-3 py-2 rounded-xl border border-amber-200">
                {isAdminUnlocked ? 'Please upload PDF' : 'Waiting for Teacher to upload PDF'}
              </div>
            )}
            {isAdminUnlocked && (
              <button
                onClick={() => setIsUploadModalOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-colors"
              >
                <FileUp className="w-4 h-4" />
                {currentPdf ? 'Replace PDF' : 'Upload PDF'}
              </button>
            )}
          </div>
        </div>

        {/* PDF Reader Viewer Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 space-y-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                {currentPdf ? currentPdf.name : `${currentSubject.nameEn} Official Support Material PDF`}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Secure, read-only official CBSE book viewer</p>
            </div>
            {currentPdf && (
              <div className="flex items-center gap-3">
                <a
                  href={currentPdf.url}
                  download={currentPdf.name}
                  className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </a>
              </div>
            )}
          </div>

          {loadingPdfs ? (
            <div className="py-24 text-center space-y-3">
              <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-xs text-slate-500">Loading saved PDF files from storage...</p>
            </div>
          ) : currentPdf ? (
            <div className="w-full h-[800px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 shadow-inner">
              <iframe
                src={currentPdf.url}
                title={currentPdf.name}
                className="w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="py-24 text-center space-y-4 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-2xl bg-slate-50 dark:bg-slate-800/30">
              <BookOpen className="w-12 h-12 text-slate-400 mx-auto" />
              <div className="max-w-md mx-auto space-y-1">
                <h4 className="text-base font-bold text-slate-900 dark:text-white">No PDF Uploaded Yet for {currentSubject.nameEn}</h4>
                <p className="text-xs text-slate-500">
                  {isAdminUnlocked 
                    ? 'Click "Upload PDF" above to upload the official support material PDF.' 
                    : 'The teacher has not uploaded the official PDF for this subject yet. Please check back later or contact your teacher.'}
                </p>
              </div>
              {isAdminUnlocked && (
                <button
                  onClick={() => setIsUploadModalOpen(true)}
                  className="px-5 py-2.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-colors"
                >
                  Upload Official PDF Now
                </button>
              )}
            </div>
          )}
        </div>
      </main>

      {/* ADMIN PIN LOGIN MODAL */}
      {isPinModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-sm w-full p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-indigo-600" />
                Teacher / Creator Login
              </h3>
              <button onClick={() => setIsPinModalOpen(false)} className="p-1 rounded-lg text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAdminLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Enter Secret Password</label>
                <input
                  type="password"
                  required
                  value={adminPinInput}
                  onChange={e => setAdminPinInput(e.target.value)}
                  placeholder="Enter password..."
                  className="w-full p-3 text-sm text-center font-medium bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
                />
                {pinError && <p className="text-xs text-rose-600 mt-1 text-center">Incorrect password. Please try again.</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm transition-colors"
              >
                Unlock Admin Mode
              </button>
            </form>
          </div>
        </div>
      )}

      {/* UPLOAD PDF MODAL */}
      {isUploadModalOpen && isAdminUnlocked && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 max-w-lg w-full p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Upload Official PDF Support Material</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Lock official support material PDF for students</p>
              </div>
              <button onClick={() => setIsUploadModalOpen(false)} className="p-2 rounded-xl text-slate-400 hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">Select Subject</label>
                <select
                  value={uploadSubjectId}
                  onChange={e => setUploadSubjectId(e.target.value)}
                  className="w-full p-3 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white"
                >
                  {SUBJECTS.map(s => (
                    <option key={s.id} value={s.id}>{s.nameEn} ({s.nameHi})</option>
                  ))}
                </select>
              </div>

              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-8 text-center space-y-3 bg-slate-50 dark:bg-slate-800/50">
                <FileUp className="w-10 h-10 text-indigo-600 mx-auto" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Choose official support material PDF book</h4>
                  <p className="text-xs text-slate-500 mt-1">High-capacity storage enabled. Any large PDF size is supported without limits.</p>
                </div>
                <label className="inline-block px-5 py-2.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-sm cursor-pointer transition-colors">
                  {uploadingPdf ? 'Saving Large PDF...' : 'Select PDF File'}
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handlePdfFileUpload}
                    disabled={uploadingPdf}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
