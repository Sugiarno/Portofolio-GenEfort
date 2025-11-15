

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import PortfolioSection from './components/PortfolioSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import CommentsSection from './components/CommentsSection';
import Modal from './components/Modal';
import { Meteors } from './components/ui/meteors';

import { PortfolioItem, Comment } from './types';
import { generateCreativeReply } from './services/geminiService';

interface ToastMessage {
  id: number;
  message: string;
}

const InfoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
  </svg>
);

const portfolioItemsData: PortfolioItem[] = [
  {
    id: 1,
    type: 'gallery',
    category: 'Automation',
    title: 'AI Automation Workflow (N8N)',
    thumbnailUrl: 'https://i.imgur.com/XyhzeQL.png',
    contentUrl: [
      'https://i.imgur.com/XyhzeQL.png',
      'https://i.imgur.com/cJYji8p.png',
      'https://i.imgur.com/ssG6m7d.png',
      'https://i.imgur.com/ZNzoNkC.png'
    ],
    description: (
      <div>
        <h4 className="text-lg font-bold text-cyan-400 mb-2">Alur Chatbot Pelaporan Perilaku Siswa</h4>
        <p className="text-gray-300 leading-relaxed mb-3">
          Gambar-gambar ini menunjukkan alur kerja chatbot yang dirancang untuk membuat laporan perilaku siswa secara otomatis. Sistem ini mampu merekam input dalam berbagai format, termasuk <strong>teks, suara, gambar, dan bahkan video</strong>.
        </p>
        <p className="text-gray-300 leading-relaxed mb-3">
          Setiap laporan yang masuk akan disimpan secara terstruktur di <strong>Google Sheets</strong> dan file buktinya (gambar/video/suara) diarsipkan di <strong>Google Drive</strong>. Setelah data berhasil disimpan, chatbot akan memberikan konfirmasi laporan kembali kepada pengguna.
        </p>
        <p className="text-gray-300 leading-relaxed mb-3">
          Pengguna dapat dengan mudah meminta rekap laporan perilaku untuk satu siswa, beberapa siswa, atau seluruh siswa melalui perintah sederhana.
        </p>
        <p className="text-gray-300 leading-relaxed font-semibold">
          Hebatnya lagi, chatbot ini juga dapat diakses oleh orang tua, memungkinkan mereka untuk memantau perilaku anak mereka di sekolah dengan bukti yang jelas dan transparan.
        </p>
      </div>
    )
  },
  {
    id: 2,
    type: 'gallery',
    category: 'Leadership Training',
    title: 'Leadership Training Gallery',
    thumbnailUrl: 'https://i.imgur.com/EU7BXyj.jpeg',
    contentUrl: [
      "https://i.imgur.com/EU7BXyj.jpeg",
      "https://i.imgur.com/7B1vVz4.jpeg",
      "https://i.imgur.com/dkakjOd.jpeg",
      "https://i.imgur.com/CFRiSTT.jpeg",
      "https://i.imgur.com/WsxRxYU.jpeg"
    ]
  },
  {
    id: 4,
    type: 'website-links',
    category: 'Educational Website',
    title: 'Interactive Materials',
    thumbnailUrl: 'https://i.imgur.com/0UnfdYZ.jpg',
    contentUrl: Array.from({ length: 12 }, (_, i) => {
      const grade = i + 1;
      const gradesWithSublinks = [5, 7, 10];
      const gradesWithNotification = [1, 2, 3, 4, 6, 8, 9, 11, 12];
      
      if (gradesWithSublinks.includes(grade)) {
        let subLinks = [
            { label: 'Mathematics Website', url: 'https://www.khanacademy.org/math' },
            { label: 'Science Explorations', url: 'https://www.nationalgeographic.com/science' },
            { label: 'History Archives', url: 'https://www.history.com/' },
          ];

        if (grade === 5) {
          subLinks.push({
            label: 'Matematika: Pecahan dengan pendekatan CPA',
            url: 'https://komputer-desain.my.canva.site/pecahan-kelas-5-dengan-pendekatan-cpa'
          });
          subLinks.push({
            label: 'Permainan edukatif pecahan',
            url: 'https://komputer-desain.my.canva.site/fraction-calculation-operations'
          });
          subLinks.push({
            label: 'Matematika: Operasi hitung desimal dan pecahan',
            url: 'https://komputer-desain.my.canva.site/operasi-hitung-desimal-dan-persentase-kelas-5-sd'
          });
        }

        if (grade === 7) {
          subLinks = [{
            label: 'Matematika: Bilangan rasional dan irasional',
            url: 'https://komputer-desain.my.canva.site/math-gr-7-bil-rasional-dan-bil-irasional'
          }];
        }
        
        if (grade === 10) {
          subLinks[0] = {
            label: 'Fungsi Korespondonsi satu satu, komposisi, & Invers',
            url: 'https://komputer-desain.my.canva.site/math-gr-10-fungsi-satu-ke-satu-komposisi-dan-invers'
          };
          subLinks[1] = {
            label: 'Relasi dan Fungsi',
            url: 'https://komputer-desain.my.canva.site/matematika-kelas-10-relasi-dan-fungsi'
          };
          subLinks[2] = {
            label: 'Fisika: Kinematika gerak lurus',
            url: 'https://komputer-desain.my.canva.site/fisika-grade-10-kinematika-gerak-lurus'
          };
          subLinks.push({
            label: 'Fisika: Besaranvektor dan saklar',
            url: 'https://komputer-desain.my.canva.site/fisika-grade-10-besaran-vektor-dan-skalar'
          });
        }

        return {
          label: `Grade ${grade}`,
          url: `#`,
          subLinks: subLinks
        };
      }
      if (gradesWithNotification.includes(grade)) {
        return {
          label: `Grade ${grade}`,
          url: '#',
          notification: 'Website akan segera diupdate'
        };
      }
      return {
        label: `Grade ${grade}`,
        url: `#`,
      };
    })
  },
  {
    id: 5,
    type: 'website-links',
    category: 'Educational Website',
    title: 'Educational Games',
    thumbnailUrl: 'https://i.imgur.com/dw2Q2ba.jpg',
    contentUrl: [
      {
        label: 'Grade 5: Operasi hitung pecahan',
        url: 'https://komputer-desain.my.canva.site/fraction-calculation-operations'
      }
    ]
  },
  { id: 6, type: 'website', category: 'HMP Events', title: 'First Gathering', thumbnailUrl: 'https://i.imgur.com/arRgKpD.jpg', contentUrl: 'https://www.youtube.com/live/k4eEWizVKhs?si=wrgfXlxLIric0Z6O' },
  {
    id: 7,
    type: 'gallery',
    category: 'Volunteer',
    title: 'Volunteer Work Documentation',
    thumbnailUrl: 'https://i.imgur.com/bHrwPF3.jpg',
    contentUrl: [
      'https://i.imgur.com/bHrwPF3.jpg',
      'https://i.imgur.com/XPH2sJS.jpg',
      'https://i.imgur.com/yugqV8Y.jpg'
    ]
  },
  { id: 8, type: 'website', category: 'HMP Events', title: 'Sport Day', thumbnailUrl: 'https://i.imgur.com/vwE3wUm.jpeg', contentUrl: 'https://www.instagram.com/reel/Clx4erAPTV2/?igsh=MTZkMjR4czQ3YWR6cQ==' },
  { id: 3, type: 'photo', category: 'HMP Events', title: 'Event Photography Collection', thumbnailUrl: 'https://picsum.photos/seed/eventphoto/600/400', contentUrl: 'https://picsum.photos/seed/eventphoto/1200/800' },
];

const CvContent: React.FC = () => (
  <div className="text-left text-gray-300 max-h-[80vh] overflow-y-auto p-2">
    <h2 className="text-3xl font-bold text-white mb-2 text-center">SUGIARNO PANGGALO, S.Pd., B.Ed.</h2>
    <div className="text-center mb-6 border-b border-gray-700 pb-4">
      <p>Jl. Adibai Sumberker, Kel. Mandouw, Kec. Samofa, Biak Numfor</p>
      <p>+62-81245458302 | sugiarnopanggalo1802@gmail.com</p>
      <a href="https://www.linkedin.com/in/sugiarno-panggalo/" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">www.linkedin.com/in/sugiarno-panggalo/</a>
    </div>

    <h3 className="text-xl font-bold text-cyan-400 border-b border-cyan-400/50 pb-1 mb-3">PROFIL PROFESIONAL</h3>
    <p>Lulusan Pendidikan Matematika dari Universitas Pelita Harapan dengan fondasi kuat dalam pengolahan dan analisis data numerik untuk menyusun laporan pertanggungjawaban yang detail dan akurat. Terampil menggunakan Microsoft Office, Google Workspace, dan AI automation (N8N) untuk efisiensi kerja. Berpengalaman dalam organisasi mahasiswa, terbukti mampu merancang dan menyelenggarakan acara, serta bertanggung jawab penuh atas dokumentasi dan pelaporan. Ahli dalam multimedia dan editing (Canva, Capcut, DaVinci Resolve) dengan soft skill komunikasi, kerjasama tim, dan adaptasi teknologi yang baik.</p>
    
    <h3 className="text-xl font-bold text-cyan-400 border-b border-cyan-400/50 pb-1 mb-3 mt-6">KETERAMPILAN</h3>
    <h4 className="font-semibold text-white mb-2">Keterampilan Teknis:</h4>
    <ul className="list-disc pl-5 space-y-1">
      <li><strong>Al Automation N8N:</strong> Membuat otomatisasi pekerjaan yang repetitif dan chatbot sesuai kebutuhan.</li>
      <li><strong>Microsoft Office (Word, Excel, PowerPoint):</strong> Mengelola informasi menjadi data yang siap pakai.</li>
      <li><strong>Google Workspace (Docs, Spreadsheet, Google slides):</strong> Mengelola informasi menjadi data yang siap pakai.</li>
      <li><strong>Multimedia (Fotografi, Videografi, Editing):</strong> Canva, Capcut, Davinci Resolve, Adobe Premiere Pro.</li>
    </ul>
    <h4 className="font-semibold text-white mb-2 mt-4">Keterampilan Non-Teknis:</h4>
    <ul className="list-disc pl-5 space-y-1">
      <li>Komunikasi (Lisan dan Tulisan), Kerja Tim, Supervisi dan Koordinasi, Organisasi dan Manajemen Waktu, Problem Solving, Adaptasi Teknologi, dan Kemampuan Belajar Cepat.</li>
    </ul>

    <h3 className="text-xl font-bold text-cyan-400 border-b border-cyan-400/50 pb-1 mb-3 mt-6">PENGALAMAN KERJA/ORGANISASI</h3>
    <div className="mb-4">
      <div className="flex justify-between items-baseline">
        <h4 className="font-bold text-lg text-white">Guru Matematika, Physical Education, dan Elective Computer & Design</h4>
        <p className="text-sm text-gray-400">Jul 2024 - Sekarang</p>
      </div>
      <p className="text-md font-semibold text-gray-300 mb-2">SLH Biak</p>
      <ul className="list-disc pl-5 text-sm space-y-1">
        <li>Membuat bahan ajar yang interaktif dan inovatif yang dapat membantu guru lain dan siswa.</li>
      </ul>
    </div>
    <div className="mb-4">
      <div className="flex justify-between items-baseline">
        <h4 className="font-bold text-lg text-white">Pengurus Himpunan Mahasiswa Program Studi Pendidikan Matematika</h4>
        <p className="text-sm text-gray-400">Jul 2022 - Jul 2023</p>
      </div>
      <p className="text-md font-semibold text-gray-300 mb-2">(Bagian Non Akademik)</p>
      <ul className="list-disc pl-5 text-sm space-y-1">
        <li>Merancang dan menyelenggarakan berbagai kegiatan non-akademik untuk mendukung pengembangan mahasiswa.</li>
        <li>Menyusun proposal kegiatan (Ms. Word) dan Laporan Pertanggungjawaban (Ms. Excel) yang detail dan akurat.</li>
        <li>Mengkoordinir dan memimpin dua program kerja utama, "First Gathering" dan "Sport Day," yang menarik partisipasi hingga 100 peserta.</li>
      </ul>
    </div>
    <div>
      <div className="flex justify-between items-baseline">
        <h4 className="font-bold text-lg text-white">Kordinator Divisi Desain, Dokumentasi, dan Multimedia</h4>
        <p className="text-sm text-gray-400">May 2023 - Jul 2023</p>
      </div>
      <p className="text-md font-semibold text-gray-300 mb-2">Advanced Leadership Training 2023</p>
      <ul className="list-disc pl-5 text-sm space-y-1">
        <li>Bertanggung jawab atas dokumentasi kegiatan organisasi, termasuk desain (Ms. Power Point), foto, video, dan laporan.</li>
        <li>Mengelola dan mengarsipkan file multimedia dan dokumen penting organisasi (Google Drive).</li>
      </ul>
    </div>
    
    <h3 className="text-xl font-bold text-cyan-400 border-b border-cyan-400/50 pb-1 mb-3 mt-6">PENDIDIKAN</h3>
    <div>
      <div className="flex justify-between items-baseline">
        <h4 className="font-bold text-lg text-white">Sarjana Pendidikan (S.Pd) & Bachelor of Education (B.Ed.)</h4>
        <p className="text-sm text-gray-400">Aug 2020 - Jul 2024</p>
      </div>
      <p className="text-md font-semibold text-gray-300">Universitas Pelita Harapan - Jurusan Pendidikan Matematika</p>
    </div>
  </div>
);


const App: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>([
    { id: 1, author: 'Jane Doe', text: 'Amazing work! Really inspired by your creativity.', isAI: false, timestamp: new Date(Date.now() - 3600000) },
    { id: 2, author: 'AI Assistant', text: 'Thank you so much, Jane! I\'m thrilled you enjoyed it.', isAI: true, timestamp: new Date(Date.now() - 3540000) }
  ]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<React.ReactNode>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const portfolioRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const commentsRef = useRef<HTMLDivElement>(null);

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const addToast = useCallback((message: string) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message }]);
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  }, []);
  
  const addComment = async (author: string, text: string) => {
    const newComment: Comment = { id: Date.now(), author, text, isAI: false, timestamp: new Date() };
    setComments(prev => [...prev, newComment]);

    const loadingAIComment: Comment = { id: Date.now() + 1, author: 'AI Assistant', text: 'Thinking...', isAI: true, isLoading: true, timestamp: new Date() };
    setComments(prev => [...prev, loadingAIComment]);

    try {
      const replyText = await generateCreativeReply(text);
      const aiReply: Comment = { id: Date.now() + 2, author: 'AI Assistant', text: replyText, isAI: true, timestamp: new Date() };
      setComments(prev => prev.filter(c => c.isLoading !== true).concat(aiReply));
    } catch (error) {
      console.error("Failed to get AI reply:", error);
      const errorReply: Comment = { id: Date.now() + 2, author: 'AI Assistant', text: 'Sorry, I had a moment of circuits crossing. Thank you for your comment!', isAI: true, timestamp: new Date() };
      setComments(prev => prev.filter(c => c.isLoading !== true).concat(errorReply));
    }
  };
  
  const openModal = (content: React.ReactNode) => {
    setModalContent(content);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
  };
  
  const handleViewCv = () => {
    openModal(
      <div className="bg-gray-800 rounded-lg shadow-2xl p-6 max-w-4xl w-full mx-4">
        <CvContent />
      </div>
    );
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = [portfolioRef.current, aboutRef.current, experienceRef.current, contactRef.current, commentsRef.current];
    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);


  return (
    <div className="min-h-screen bg-gray-900 selection:bg-cyan-500 selection:text-white relative overflow-x-hidden">
      <Meteors number={40} />
      <div className="relative z-10">
        <Header refs={{ portfolioRef, aboutRef, experienceRef, contactRef, commentsRef }} />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Hero />
          
          <div ref={portfolioRef} className="fade-in-section -mt-40">
            <PortfolioSection portfolioItems={portfolioItemsData} openModal={openModal} addToast={addToast} />
          </div>

          <div ref={aboutRef} className="fade-in-section">
            <AboutSection onViewCv={handleViewCv} />
          </div>

          <div ref={experienceRef} className="fade-in-section">
            <ExperienceSection />
          </div>

          <div ref={contactRef} className="fade-in-section">
            <ContactSection />
          </div>

          <div ref={commentsRef} className="fade-in-section">
            <CommentsSection comments={comments} onAddComment={addComment} />
          </div>
        </main>
        <footer className="text-center py-8 text-gray-500 border-t border-gray-800 mt-20">
          <p>&copy; {new Date().getFullYear()} Sugiarno Panggalo. All Rights Reserved.</p>
        </footer>
      </div>
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        {modalContent}
      </Modal>
      <div className="fixed top-5 right-5 z-[100] space-y-2">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 50, scale: 0.3 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
              className="flex items-center p-4 max-w-sm w-full bg-gray-800 text-white rounded-lg shadow-lg border border-cyan-500/50"
            >
              <InfoIcon className="w-6 h-6 text-cyan-400 mr-3" />
              <span>{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;