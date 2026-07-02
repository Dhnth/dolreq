import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Send, Cake, Heart, Candy, User, Phone, Sparkles, Gift, Star, Zap, Pencil, AlertCircle, CheckCircle, XCircle, Info, X, Battery, RefreshCw, Key, ExternalLink, Save, ArrowLeft, Lightbulb, Globe, LogIn, Smartphone, Plus, QrCode, Clipboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const templates = [
  { 
    id: 'ultah', 
    name: 'Ucapan Ultah', 
    icon: Cake, 
    message: 'Selamat Ulang Tahun! 🎉 Semoga panjang umur, sehat selalu, dan jadi pribadi yang lebih keren lagi! 🎂🥳',
    color: 'bg-pink-500',
    emoji: ''
  },
  { 
    id: 'thanks', 
    name: 'Terima Kasih', 
    icon: Heart, 
    message: 'Makasih banyak ya! 🙏 Kamu tuh keren banget udah bantu aku. Semoga kebaikanmu dibalas berlipat ganda! ❤️',
    color: 'bg-red-500',
    emoji: ''
  },
  { 
    id: 'dodol', 
    name: 'Minta Dodol', 
    icon: Candy, 
    message: 'Mau dong dodol nyaaa 🍬 hehehe. Nanti aku ganti ya janji! 🙏🤲',
    color: 'bg-orange-500',
    emoji: ''
  },
  { 
    id: 'semangat', 
    name: 'Semangat!', 
    icon: Zap, 
    message: 'SEMANGATTT! 💪 Kamu pasti bisa! Jangan nyerah, aku dukung kamu terus! 🔥🚀',
    color: 'bg-yellow-500',
    emoji: ''
  }
];

// Komponen Halaman Cara Mendapatkan Token
const HowToGetApiPage = () => {
  const navigate = useNavigate();
  
  const steps = [
    {
      number: 1,
      title: "Buka Website Fonnte",
      description: "Kunjungi https://fonnte.com di browser kamu.",
      action: "Klik tombol 'Login' jika sudah punya akun, atau 'Register' jika belum.",
      icon: <Globe size={24} strokeWidth={2} />,
      tip: "Gunakan email aktif untuk registrasi."
    },
    {
      number: 2,
      title: "Login ke Dashboard",
      description: "Masukkan email dan password yang sudah didaftarkan.",
      action: "Setelah login, kamu akan diarahkan ke halaman Dashboard.",
      icon: <LogIn size={24} strokeWidth={2} />,
      tip: "Jika lupa password, klik 'Lupa Password'."
    },
    {
      number: 3,
      title: "Buka Menu Device",
      description: "Di sidebar kiri dashboard, cari dan klik menu 'Device'.",
      action: "Menu Device biasanya berada di bawah menu Dashboard.",
      icon: <Smartphone size={24} strokeWidth={2} />,
      tip: "Pastikan kamu berada di halaman Device."
    },
    {
      number: 4,
      title: "Tambah Device Baru",
      description: "Klik tombol 'Add Device' atau 'Tambah Device'.",
      action: "Isi form yang muncul:",
      icon: <Plus size={24} strokeWidth={2} />,
      subSteps: [
        "• Device Name: Bebas (contoh: Bot WhatsApp Saya)",
        "• Device Number: Nomor WhatsApp yang akan digunakan (contoh: 628123456789)"
      ],
      tip: "Untuk kolom lain bisa diabaikan (biarkan default)."
    },
    {
      number: 5,
      title: "Hubungkan WhatsApp",
      description: "Setelah device dibuat, klik tombol 'Connect'.",
      action: "Akan muncul QR Code. Scan menggunakan WhatsApp kamu.",
      icon: <QrCode size={24} strokeWidth={2} />,
      subSteps: [
        "• Buka WhatsApp di HP",
        "• Tap menu (3 titik) → WhatsApp Web",
        "• Scan QR Code yang muncul di layar"
      ],
      tip: "Pastikan koneksi internet stabil saat scan QR."
    },
    {
      number: 6,
      title: "Ambil Token API",
      description: "Setelah device terhubung (status 'Connected'),",
      action: "Klik tombol 'Token' untuk melihat/menyalin API Key.",
      icon: <Key size={24} strokeWidth={2} />,
      subSteps: [
        "• Token akan muncul dalam bentuk teks panjang",
        "• Klik 'Copy' untuk menyalin token"
      ],
      tip: "Simpan token di tempat aman, jangan bagikan ke orang lain!"
    },
    {
      number: 7,
      title: "Masukkan Token ke Aplikasi",
      description: "Kembali ke aplikasi Dodol Request.",
      action: "Paste token yang sudah disalin ke kolom input Token API.",
      icon: <Clipboard size={24} strokeWidth={2} />,
      tip: "Token akan tersimpan otomatis di browser kamu."
    }
  ];

  return (
    <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-6">
          <div className="flex items-center gap-4 flex-wrap">
            <button 
              onClick={() => navigate('/')}
              className="bg-gray-200 p-3 border-4 border-black font-black hover:bg-gray-300 transition-all flex items-center gap-2"
            >
              <ArrowLeft size={20} strokeWidth={2.5} />
              Kembali
            </button>
            <div className="flex-1">
              <h1 className="font-black text-2xl md:text-3xl uppercase tracking-tighter flex items-center gap-3">
                <Key size={32} strokeWidth={2.5} className="text-yellow-500" />
                Cara Mendapatkan Token Fonnte
              </h1>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="bg-blue-100 border-4 border-blue-600 shadow-[6px_6px_0px_0px_rgba(37,99,235,0.3)] p-5">
          <div className="flex items-start gap-3">
            <Info size={24} strokeWidth={2} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-black text-blue-800 uppercase text-sm">Apa itu Token Fonnte?</p>
              <p className="text-blue-700 text-sm mt-1">
                Token API adalah kunci rahasia yang menghubungkan aplikasi kamu dengan akun Fonnte. 
                Token ini diperlukan agar aplikasi bisa mengirim pesan WhatsApp melalui akun Fonnte milikmu.
              </p>
            </div>
          </div>
        </div>

        {/* Steps */}
        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 space-y-6">
          {steps.map((step) => (
            <div key={step.number} className="border-b-4 border-black last:border-b-0 pb-6 last:pb-0">
              <div className="flex items-start gap-4">
                {/* Step Number */}
                <div className="bg-yellow-400 w-10 h-10 flex items-center justify-center border-4 border-black font-black text-xl shrink-0">
                  {step.number}
                </div>
                
                {/* Step Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <div className="text-yellow-600">
                      {step.icon}
                    </div>
                    <h3 className="font-black text-lg uppercase tracking-tighter">
                      {step.title}
                    </h3>
                  </div>
                  
                  <p className="text-gray-700 font-bold text-sm mb-2">
                    {step.description}
                  </p>
                  
                  <p className="text-gray-600 text-sm">
                    <span className="font-black">Yang harus dilakukan:</span> {step.action}
                  </p>
                  
                  {step.subSteps && (
                    <div className="mt-2 pl-4 border-l-4 border-yellow-400">
                      {step.subSteps.map((subStep, i) => (
                        <p key={i} className="text-gray-600 text-sm font-mono">
                          {subStep}
                        </p>
                      ))}
                    </div>
                  )}
                  
                  {step.tip && (
                    <div className="mt-3 bg-yellow-100 p-2 border-2 border-yellow-400 inline-block">
                      <p className="text-xs font-black text-yellow-800 flex items-center gap-1">
                        <Lightbulb size={14} strokeWidth={2} />
                        Tips: {step.tip}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Success Box */}
        <div className="bg-green-100 border-4 border-green-600 shadow-[6px_6px_0px_0px_rgba(22,163,74,0.3)] p-5">
          <div className="flex items-start gap-3">
            <CheckCircle size={24} strokeWidth={2} className="text-green-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-black text-green-800 uppercase text-sm">Selesai!</p>
              <p className="text-green-700 text-sm mt-1">
                Token sudah siap digunakan. Kembali ke aplikasi dan masukkan token untuk mulai mengirim pesan WhatsApp.
              </p>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <button
            onClick={() => navigate('/')}
            className="bg-green-500 text-white p-4 border-4 border-black font-black text-xl uppercase inline-flex items-center gap-3 hover:bg-green-600 transition-all hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-x-1 active:translate-y-1 active:shadow-none"
          >
            <ArrowLeft size={24} strokeWidth={2.5} />
            Kembali ke Aplikasi
          </button>
        </div>
      </div>
    </div>
  );
};

// Komponen Modal Input API Key
// Komponen Modal Input API Key
const ApiKeyModal = ({ isOpen, onSave, onClose }) => {
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError('Token API tidak boleh kosong!');
      return;
    }
    if (apiKey.trim().length < 10) {
      setError('Token API tidak valid (terlalu pendek)');
      return;
    }
    onSave(apiKey.trim());
    setApiKey('');
    setError('');
    onClose(); // ✅ TUTUP MODAL API SETELAH SAVE
  };

  const handleHowToGet = () => {
    navigate('/how-to-get-api');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 50 }}
        className="relative bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full z-50"
      >
        <div className="bg-yellow-400 p-5 border-b-4 border-black flex items-center gap-3">
          <Key size={28} strokeWidth={2.5} />
          <h2 className="font-black text-xl uppercase tracking-tighter">Masukkan Token Fonnte</h2>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="font-bold text-gray-700">
            Token API diperlukan untuk mengirim pesan via WhatsApp.
          </p>
          
          <div>
            <label className="flex items-center gap-2 font-black text-sm uppercase mb-2">
              Token API
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Masukkan token dari dashboard Fonnte..."
              className="w-full p-3 border-4 border-black bg-gray-50 font-mono text-sm focus:outline-none focus:bg-yellow-200"
            />
            {error && (
              <p className="text-red-600 font-bold text-xs mt-2 flex items-center gap-1">
                <AlertCircle size={12} /> {error}
              </p>
            )}
          </div>
          
          <button
            onClick={handleHowToGet}
            className="w-full bg-gray-200 text-black p-3 border-4 border-black font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-gray-300 transition-all"
          >
            <ExternalLink size={16} />
            Cara Mendapatkan Token?
          </button>
        </div>
        
        <div className="p-5 border-t-4 border-black bg-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-500 text-white p-3 border-4 border-black font-black text-sm uppercase hover:bg-gray-600 transition-all"
          >
            Nanti Saja
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-green-500 text-white p-3 border-4 border-black font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-green-600 transition-all"
          >
            <Save size={16} />
            Simpan
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// Komponen Modal Settings (untuk ganti API key)
const SettingsModal = ({ isOpen, onClose, onSave, currentToken }) => {
  const [apiKey, setApiKey] = useState(currentToken || '');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError('Token API tidak boleh kosong!');
      return;
    }
    onSave(apiKey.trim());
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 50 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className="relative bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full"
      >
        <div className="bg-blue-400 p-5 border-b-4 border-black flex items-center gap-3">
          <Key size={28} strokeWidth={2.5} />
          <h2 className="font-black text-xl uppercase tracking-tighter">Ganti Token API</h2>
        </div>
        
        <div className="p-6 space-y-4">
          <p className="font-bold text-gray-700">
            Masukkan token Fonnte yang baru.
          </p>
          
          <div>
            <label className="flex items-center gap-2 font-black text-sm uppercase mb-2">
              Token API
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Token baru dari dashboard Fonnte..."
              className="w-full p-3 border-4 border-black bg-gray-50 font-mono text-sm focus:outline-none focus:bg-yellow-200"
            />
            {error && (
              <p className="text-red-600 font-bold text-xs mt-2">{error}</p>
            )}
          </div>
        </div>
        
        <div className="p-5 border-t-4 border-black bg-gray-100 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-500 text-white p-3 border-4 border-black font-black text-sm uppercase hover:bg-gray-600 transition-all"
          >
            Batal
          </button>
          <button
            onClick={handleSave}
            className="flex-1 bg-blue-500 text-white p-3 border-4 border-black font-black text-sm uppercase hover:bg-blue-600 transition-all"
          >
            Simpan Token
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// Komponen Modal Neobrutalism (umum)
const NeoModal = ({ isOpen, onClose, title, message, type = 'info' }) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch(type) {
      case 'success':
        return <CheckCircle size={32} strokeWidth={2.5} className="text-green-600" />;
      case 'error':
        return <XCircle size={32} strokeWidth={2.5} className="text-red-600" />;
      case 'warning':
        return <AlertCircle size={32} strokeWidth={2.5} className="text-yellow-600" />;
      default:
        return <Info size={32} strokeWidth={2.5} className="text-blue-600" />;
    }
  };

  const getBorderColor = () => {
    switch(type) {
      case 'success': return 'border-green-500';
      case 'error': return 'border-red-500';
      case 'warning': return 'border-yellow-500';
      default: return 'border-blue-500';
    }
  };

  const getButtonColor = () => {
    switch(type) {
      case 'success': return 'bg-green-500 hover:bg-green-600';
      case 'error': return 'bg-red-500 hover:bg-red-600';
      case 'warning': return 'bg-yellow-500 hover:bg-yellow-600';
      default: return 'bg-blue-500 hover:bg-blue-600';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={onClose} />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', bounce: 0.3 }}
            className={`relative bg-white border-4 ${getBorderColor()} shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full`}
          >
            <div className={`p-5 border-b-4 border-black flex items-center justify-between ${getBorderColor()} bg-linear-to-r from-gray-50 to-white`}>
              <div className="flex items-center gap-3">
                {getIcon()}
                <h2 className="font-black text-xl uppercase tracking-tighter">{title}</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 border-4 border-black bg-gray-200 hover:bg-gray-300 transition-all hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
              >
                <X size={20} strokeWidth={2.5} />
              </button>
            </div>
            
            <div className="p-6">
              <p className="font-bold text-gray-800 whitespace-pre-wrap leading-relaxed">
                {message}
              </p>
            </div>
            
            <div className="p-5 border-t-4 border-black bg-gray-100">
              <button
                onClick={onClose}
                className={`w-full ${getButtonColor()} text-white p-3 border-4 border-black font-black text-lg uppercase transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none`}
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

// Komponen Card Kuota
const QuotaCard = ({ quota, isLoading, onRefresh }) => {
  const getQuotaColor = () => {
    if (quota === null) return 'bg-gray-500';
    if (quota <= 100) return 'bg-red-500';
    if (quota <= 500) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  return (
    <div className="bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Battery size={20} strokeWidth={2.5} />
          <h3 className="font-black text-sm uppercase">SISA KUOTA</h3>
        </div>
        <button
          onClick={onRefresh}
          disabled={isLoading}
          className="p-2 border-4 border-black bg-gray-200 hover:bg-gray-300 transition-all hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] disabled:opacity-50"
        >
          <RefreshCw size={14} strokeWidth={2.5} className={isLoading ? 'animate-spin' : ''} />
        </button>
      </div>
      
      <div className="text-center">
        <span className={`text-4xl font-black ${getQuotaColor()} text-white px-4 py-2 border-4 border-black inline-block`}>
          {quota !== null ? quota : '?'}
        </span>
        <p className="text-sm font-bold text-gray-600 mt-2">/ pesan tersisa</p>
      </div>
    </div>
  );
};

// Komponen Utama (Dashboard)
const Dashboard = ({ fonnteToken, saveToken, setShowSettingsModal, showModal, fetchQuota }) => {
  const [pengirim, setPengirim] = useState('');
  const [penerima, setPenerima] = useState('');
  const [nomor, setNomor] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [customMessage, setCustomMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [nomorError, setNomorError] = useState('');
  const [quota, setQuota] = useState(null);
  const [isLoadingQuota, setIsLoadingQuota] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);

  const validatePhoneNumber = (number) => {
    const cleanNumber = number.replace(/[^0-9]/g, '');
    
    if (!cleanNumber) {
      return { valid: false, message: 'Nomor tidak boleh kosong' };
    }
    
    if (!cleanNumber.startsWith('62')) {
      return { valid: false, message: 'Nomor harus dimulai dengan 62 (contoh: 628123456789)' };
    }
    
    if (cleanNumber.length < 10 || cleanNumber.length > 15) {
      return { valid: false, message: 'Panjang nomor tidak valid (10-15 digit)' };
    }
    
    return { valid: true, message: '' };
  };

  const handleNomorChange = (e) => {
    let value = e.target.value.replace(/[^0-9]/g, '');
    
    if (value.startsWith('0')) {
      value = '62' + value.substring(1);
    }
    
    setNomor(value);
    
    const validation = validatePhoneNumber(value);
    setNomorError(validation.valid ? '' : validation.message);
  };

  const generateMessage = () => {
    let baseMessage = selectedTemplate.message;
    if (customMessage.trim()) {
      baseMessage = customMessage;
    }
    const finalMessage = `Halo ${penerima || '[Penerima]'}! ${baseMessage}\n\n- Dari: ${pengirim || '[Pengirim]'} ✨`;
    return finalMessage;
  };

  const handleSend = async () => {
    if (!fonnteToken) {
      setShowApiModal(true);
      return;
    }

    if (!pengirim || !penerima || !nomor) {
      showModal('error', 'Data Tidak Lengkap', 
        '⚠️ Hei! Isi semua data dulu ya!\n\n• Nama Kamu\n• Nama Penerima\n• Nomor WhatsApp'
      );
      return;
    }

    const validation = validatePhoneNumber(nomor);
    if (!validation.valid) {
      showModal('error', 'Format Nomor Salah', 
        `${validation.message}\n\nContoh: 628123456789`
      );
      return;
    }

    setIsLoading(true);
    const message = generateMessage();

    try {
      const response = await fetch('https://api.fonnte.com/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': fonnteToken
        },
        body: JSON.stringify({
          target: nomor,
          message: message
        })
      });

      const result = await response.json();
      console.log('Response dari Fonnte (send):', result);

      await fetchQuota(fonnteToken);

      if (result.status === true) {
        const messageId = result.message_id?.[0] || result.id?.[0] || null;
        
        showModal('success', '✅ Pesan Berhasil Dikirim!', 
          `Pesan berhasil terkirim ke ${penerima}!\n\n📱 Nomor tujuan: ${nomor}\n🆔 Message ID: ${messageId || 'Tidak tersedia'}`
        );
      } else {
        let errorMessage = '';
        switch(result.reason) {
          case 'invalid number':
            errorMessage = 'Nomor WhatsApp tidak valid! Pastikan format 62... dan nomor aktif.';
            break;
          case 'device not connected':
            errorMessage = 'Device WhatsApp pengirim tidak terhubung! Buka dashboard Fonnte dan scan QR code.';
            break;
          case 'insufficient balance':
            errorMessage = 'Saldo Fonnte habis! Top up di dashboard Fonnte.';
            break;
          default:
            errorMessage = result.reason || 'Terjadi kesalahan yang tidak diketahui.';
        }
        
        showModal('error', '❌ Gagal Mengirim Pesan!', 
          `${errorMessage}\n\n📝 Detail: ${result.reason || 'Unknown error'}`
        );
      }
      
    } catch (error) {
      console.error('Error:', error);
      showModal('error', '❌ Gagal Terhubung ke Server!', 
        `Error: ${error.message}\n\n💡 Periksa koneksi internet dan coba lagi.`
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Load kuota
  useEffect(() => {
    if (fonnteToken) {
      const loadQuota = async () => {
        setIsLoadingQuota(true);
        const result = await fetchQuota(fonnteToken);
        if (result) setQuota(result);
        setIsLoadingQuota(false);
      };
      loadQuota();
    }
  }, [fonnteToken, fetchQuota]);

  return (
    <>
      <ApiKeyModal 
        isOpen={showApiModal}
        onSave={saveToken}
        onClose={() => setShowApiModal(false)}
      />
      
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -50, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 opacity-10">
            <Sparkles size={120} strokeWidth={1} />
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-400 p-4 border-4 border-black rotate-3">
                <Gift size={48} strokeWidth={2} />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-1">
                  DODOL<span className="text-orange-600">.REQ</span>
                </h1>
                <p className="text-base md:text-lg font-bold text-gray-700">
                  Kirim ucapan & request dodol! 
                </p>
              </div>
            </div>
            
            {fonnteToken && (
              <div className="flex gap-2">
                <button
                  onClick={() => setShowSettingsModal(true)}
                  className="p-3 border-4 border-black bg-gray-200 hover:bg-gray-300 transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                >
                  <Key size={20} strokeWidth={2.5} />
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {/* Quota Card */}
        {fonnteToken && quota !== null && (
          <QuotaCard 
            quota={quota}
            isLoading={isLoadingQuota}
            onRefresh={() => fetchQuota(fonnteToken)}
          />
        )}

        {/* Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, type: 'spring' }}
          className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-6 md:p-8 space-y-6"
        >
          {!fonnteToken && (
            <div className="bg-yellow-200 p-4 border-4 border-black text-center">
              <p className="font-black text-sm">⚠️ Token API belum diatur</p>
              <button
                onClick={() => setShowApiModal(true)}
                className="mt-3 bg-yellow-400 text-black px-4 py-2 border-4 border-black font-black text-sm uppercase hover:bg-yellow-500 transition-all"
              >
                Masukkan Token
              </button>
            </div>
          )}
          
          {/* Input Pengirim */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 font-black text-lg md:text-xl uppercase">
              <User size={24} strokeWidth={2.5} />
              Nama Kamu
            </label>
            <input
              type="text"
              value={pengirim}
              onChange={(e) => setPengirim(e.target.value)}
              placeholder="Contoh: Ujang"
              className="w-full p-4 border-4 border-black bg-gray-50 font-bold text-lg focus:outline-none focus:bg-yellow-200 transition-all"
              disabled={!fonnteToken}
            />
          </div>

          {/* Input Penerima */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 font-black text-lg md:text-xl uppercase">
              <User size={24} strokeWidth={2.5} />
              Nama Penerima
            </label>
            <input
              type="text"
              value={penerima}
              onChange={(e) => setPenerima(e.target.value)}
              placeholder="Contoh: Encing"
              className="w-full p-4 border-4 border-black bg-gray-50 font-bold text-lg focus:outline-none focus:bg-yellow-200 transition-all"
              disabled={!fonnteToken}
            />
          </div>

          {/* Input Nomor HP */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 font-black text-lg md:text-xl uppercase">
              <Phone size={24} strokeWidth={2.5} />
              Nomor WhatsApp
            </label>
            <input
              type="tel"
              value={nomor}
              onChange={handleNomorChange}
              placeholder="628123456789"
              disabled={!fonnteToken}
              className={`w-full p-4 border-4 font-bold text-lg focus:outline-none transition-all ${
                nomorError 
                  ? 'border-red-500 bg-red-50 focus:bg-red-100' 
                  : nomor && !nomorError
                    ? 'border-green-500 bg-green-50 focus:bg-green-100'
                    : 'border-black bg-gray-50 focus:bg-yellow-200'
              } ${!fonnteToken && 'opacity-50'}`}
            />
            {nomorError && (
              <p className="text-sm font-bold text-red-600 ml-2 flex items-center gap-1">
                <AlertCircle size={14} /> {nomorError}
              </p>
            )}
            {!nomorError && nomor && (
              <p className="text-sm font-bold text-green-600 ml-2 flex items-center gap-1">
                <CheckCircle size={14} /> Format nomor valid
              </p>
            )}
            <p className="text-sm font-bold text-gray-600 ml-2 flex items-center gap-1">
              <AlertCircle size={14} /> WAJIB format 62... (contoh: 628123456789)
            </p>
          </div>

          {/* Pilihan Template */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 font-black text-lg md:text-xl uppercase">
              <Star size={24} strokeWidth={2.5} />
              Pilih Template
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {templates.map((template) => {
                const Icon = template.icon;
                const isSelected = selectedTemplate.id === template.id;
                return (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    disabled={!fonnteToken}
                    className={`
                      p-4 border-4 border-black font-bold transition-all
                      flex flex-col items-center gap-2 text-sm md:text-base
                      ${isSelected 
                        ? `${template.color} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] scale-95 text-white` 
                        : 'bg-gray-100 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-0.5 hover:-translate-y-0.5'
                      }
                      ${!fonnteToken && 'opacity-50 cursor-not-allowed'}
                    `}
                  >
                    <Icon size={28} strokeWidth={2} />
                    <span className="font-black text-xs md:text-sm">
                      {template.emoji} {template.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Message */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 font-black text-lg md:text-xl uppercase">
              <Pencil /> 
              Pesan Custom (Opsional)
            </label>
            <textarea
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              placeholder="Tulis pesanmu sendiri..."
              rows={3}
              disabled={!fonnteToken}
              className="w-full p-4 border-4 border-black bg-gray-50 font-bold text-lg focus:outline-none focus:bg-yellow-200 transition-all resize-none disabled:opacity-50"
            />
          </div>

          {/* Preview Pesan */}
          <div className="bg-yellow-300 p-5 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <p className="font-black text-sm md:text-base mb-3 uppercase flex items-center gap-2">
              <Sparkles size={18} /> Preview Pesan
            </p>
            <div className="bg-white p-4 border-4 border-black">
              <p className="font-mono text-sm md:text-base break-words leading-relaxed">
                {generateMessage()}
              </p>
            </div>
          </div>

          {/* Tombol Kirim */}
          <motion.button
            whileHover={{ scale: fonnteToken && !isLoading && !nomorError ? 1.02 : 1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSend}
            disabled={isLoading || !!nomorError || !fonnteToken}
            className={`w-full text-white p-5 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] font-black text-xl md:text-2xl uppercase flex items-center justify-center gap-3 transition-all ${
              isLoading || nomorError || !fonnteToken
                ? 'bg-gray-500 cursor-not-allowed' 
                : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            <Send size={28} strokeWidth={2.5} />
            {isLoading ? 'Mengirim...' : 'Kirim via WhatsApp!'}
          </motion.button>

        </motion.div>

      </div>
    </>
  );
};

// Main App Component with Routing
function App() {
  const [fonnteToken, setFonnteToken] = useState(() => {
    return localStorage.getItem('fonnte_token') || '';
  });
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [modal, setModal] = useState({
    isOpen: false,
    title: '',
    message: '',
    type: 'info'
  });

  const showModal = (type, title, message) => {
    setModal({
      isOpen: true,
      title: title,
      message: message,
      type: type
    });
  };

  const fetchQuota = useCallback(async (token) => {
    if (!token) return null;
    
    try {
      const response = await fetch('https://api.fonnte.com/device', {
        method: 'GET',
        headers: {
          'Authorization': token
        }
      });

      const result = await response.json();
      console.log('Response dari Fonnte (device):', result);

      if (result.status === true) {
        const sisaKuota = parseInt(result.quota) || 0;
        return sisaKuota;
      } else {
        if (result.reason === 'Unauthorized' || result.status === false) {
          localStorage.removeItem('fonnte_token');
          setFonnteToken('');
          showModal('error', 'Token Tidak Valid', 'Token API Anda tidak valid atau sudah kadaluarsa. Silakan masukkan token baru.');
        }
        return 0;
      }
    } catch (error) {
      console.error('Error fetching quota:', error);
      return 0;
    }
  }, []);

  const saveToken = (token) => {
    localStorage.setItem('fonnte_token', token);
    setFonnteToken(token);
    showModal('success', 'Token Tersimpan', 'Token API berhasil disimpan!');
  };

  return (
    <BrowserRouter>
      <NeoModal 
        isOpen={modal.isOpen}
        onClose={() => setModal({ ...modal, isOpen: false })}
        title={modal.title}
        message={modal.message}
        type={modal.type}
      />
      
      <SettingsModal 
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        onSave={saveToken}
        currentToken={fonnteToken}
      />
      
      <Routes>
        <Route path="/" element={
          <div className="min-h-screen bg-linear-to-br from-amber-50 via-orange-50 to-red-50 p-4 md:p-8">
            <Dashboard 
              fonnteToken={fonnteToken}
              saveToken={saveToken}
              setShowSettingsModal={setShowSettingsModal}
              showModal={showModal}
              modal={modal}
              setModal={setModal}
              fetchQuota={fetchQuota}
            />
          </div>
        } />
        <Route path="/how-to-get-api" element={<HowToGetApiPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;