import { useState } from 'react';
import type { ElementType } from 'react';
import { Phone, Mail, MessageCircle, Shield, Car, Home, Heart, Plane, Building, Truck, HardHat, Ship, ChevronDown, X, Check, Send } from 'lucide-react';
 
import logoUrl from '../logo.jpg';
import faviconUrl from '../favicon.jpg';

 

type Service = { icon: ElementType; title: string; desc: string; color: string; details: string[] };

function App() {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '' });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  

  const services: Service[] = [
    { icon: Car, title: 'Trafik Sigortası', desc: 'Zorunlu trafik güvencesi', color: 'from-blue-500 to-blue-600', details: ['Hızlı poliçe oluşturma', 'Uygun prim seçenekleri', 'Anında destek hattı'] },
    { icon: Shield, title: 'Kasko', desc: 'Araç hırsızlık ve hasar', color: 'from-green-500 to-green-600', details: ['Tam koruma paketleri', 'Mini onarım avantajı', 'Asistans hizmeti'] },
    { icon: Ship, title: 'Tekne & Makine Sigortası', desc: 'Deniz araçları ve makine güvencesi', color: 'from-cyan-500 to-cyan-600', details: ['Tekne ve ekipman teminatı', 'Makine arızaları', 'Hızlı hasar desteği'] },
    { icon: Home, title: 'DASK', desc: 'Deprem sigortası', color: 'from-orange-500 to-orange-600', details: ['Zorunlu deprem teminatı', 'Online yenileme', 'Anında belge'] },
    { icon: Home, title: 'Konut Sigortası', desc: 'Ev ve eşyalar', color: 'from-red-500 to-red-600', details: ['Yangın-su hasarı', 'Eşya güvencesi', 'Komşu sorumluluk'] },
    { icon: Heart, title: 'Tamamlayıcı Sağlık', desc: 'Ek sağlık hizmetleri', color: 'from-pink-500 to-pink-600', details: ['Geniş anlaşmalı ağ', 'Uygun katkı payı', 'Hızlı kullanım'] },
    { icon: Heart, title: 'Özel Sağlık', desc: 'Tam sağlık kapsamı', color: 'from-rose-500 to-rose-600', details: ['Premium hastaneler', 'Yurt içi-yurt dışı', 'Ayrıcalıklı hizmet'] },
    { icon: Shield, title: 'Ferdi Kaza', desc: 'Kişisel kaza koruması', color: 'from-cyan-400 to-cyan-500', details: ['24/7 güvence', 'Esnek teminatlar', 'Hızlı başvuru'] },
    { icon: Plane, title: 'Seyahat Sağlık', desc: 'Yurt dışı güvencesi', color: 'from-sky-500 to-sky-600', details: ['Vize uygun poliçe', 'Acil sağlık desteği', 'Bagaj güvencesi'] },
    { icon: Building, title: 'İşyeri Sigortası', desc: 'İş yeri koruması', color: 'from-slate-600 to-slate-700', details: ['Makine-ekipman', 'Yangın ve hırsızlık', 'Sorumluluk teminatı'] },
    { icon: Truck, title: 'Nakliye Sigortası', desc: 'Kargo ve taşımacılık', color: 'from-amber-600 to-amber-700', details: ['Karayolu/deniz yolu', 'Geniş kapsam', 'Hızlı tazmin'] },
    { icon: HardHat, title: 'İnşaat Sigortası', desc: 'Yapı ve proje', color: 'from-yellow-600 to-yellow-700', details: ['Şantiye güvencesi', 'Montaj teminatı', '3. şahıs sorumluluk'] },
  ];

  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('loading');
    try {
      const data = new FormData();
      data.append('name', formData.name);
      data.append('email', formData.email);
      data.append('phone', formData.phone);
      data.append('service', formData.service);
      data.append('source', 'website');
      const res = await fetch('https://formspree.io/f/xblvrlkq', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!res.ok) throw new Error('submit_error');
      setSubmitStatus('success');
      setFormData({ name: '', email: '', phone: '', service: '' });
      setTimeout(() => {
        setShowContactForm(false);
        setSubmitStatus('idle');
      }, 2000);
    } catch {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 3000);
    }
  };

  const handleWhatsApp = () => {
    window.open('https://wa.me/905553315401?text=Merhaba Albatros Risk Sigorta', '_blank');
  };

  const handlePhone = () => {
    window.location.href = 'tel:02167061668';
  };

  const handleEmail = () => {
    window.location.href = 'mailto:bilgi@albatrosrisk.com';
  };

  const handleInstagram = () => {
    window.open('https://www.instagram.com/albatrosrisksigorta?igsh=MXU0YWpmd2V6M3A4bg==', '_blank');
  };

  const handleSendChat = () => {
    const msg = chatInput.trim();
    if (!msg) return;
    const url = `https://wa.me/905553315401?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 overflow-hidden">
      <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 animate-slide-in-left">
              <div className="p-2 bg-white rounded-xl shadow-sm">
                <img src={faviconUrl} alt="Albatros Risk Sigorta" className="w-10 h-10 object-cover rounded-lg" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">Albatros Risk Sigorta</h1>
                <p className="text-xs text-blue-600 font-medium">Zor zamanında yanında</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 animate-slide-in-right">
              <button
                onClick={handlePhone}
                className="p-2 sm:p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl"
                aria-label="Telefon"
              >
                <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="relative py-20 sm:py-28 md:py-36 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 pattern-grid opacity-20"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            <div className="absolute -top-12 left-1/3 w-64 h-64 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
          </div>

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center">

              <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 mb-6 sm:mb-8 leading-tight">
                Türkiye'nin güvenilir Sigorta Acentesi
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-10 sm:mb-14 max-w-3xl mx-auto px-4 leading-relaxed">
                Profesyonel danışmanlığımızla hayatınız, aracınız ve işinizi güvence altına alın.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap">
                <button
                  onClick={handleWhatsApp}
                  aria-label="WhatsApp ile teklif al"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl font-semibold text-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 shadow-xl flex items-center justify-center space-x-2 group"
                >
                  <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>WhatsApp ile Teklif Al</span>
                </button>
                <button
                  onClick={() => setShowContactForm(true)}
                  aria-label="Bilgi formunu aç"
                  className="w-full sm:w-auto px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-xl flex items-center justify-center space-x-2 group"
                >
                  <span>Bilgi Al</span>
                  <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card rounded-2xl p-5 flex items-start space-x-3">
                <Shield className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Geniş Teminatlar</p>
                  <p className="text-sm text-gray-600">İhtiyacınıza göre kapsamlı çözümler</p>
                </div>
              </div>
              <div className="glass-card rounded-2xl p-5 flex items-start space-x-3">
                <Phone className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Hızlı İletişim</p>
                  <p className="text-sm text-gray-600">WhatsApp, telefon ve e‑posta ile</p>
                </div>
              </div>
              <div className="glass-card rounded-2xl p-5 flex items-start space-x-3">
                <Heart className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold text-gray-900">Müşteri Odaklı</p>
                  <p className="text-sm text-gray-600">Danışmanlık ve takip desteği</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4">Sigorta Hizmetlerimiz</h3>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <div key={index} className="card-outline hover-lift service-card-hover" style={{ animationDelay: `${index * 50}ms` }}>
                    <div
                      className="group relative card-inner rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-blue-200 hover:ring-2 hover:ring-blue-100 overflow-hidden cursor-pointer"
                      onClick={() => setSelectedService(service)}
                      role="button"
                      aria-label={`Detay: ${service.title}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      <div className="relative z-10">
                        <div className={`bg-gradient-to-br ${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg icon-badge`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{service.title}</h4>
                        <p className="text-sm text-gray-600 mb-4">{service.desc}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-100 rounded-full px-3 py-1">Uygun Fiyat</span>
                          <div className="flex items-center text-blue-600">
                            <span className="text-sm font-semibold">Detaylar</span>
                            <ChevronDown className="w-4 h-4 ml-1 group-hover:translate-y-1 transition-transform" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        

        

        

        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">İletişime Geçin</h3>
              <p className="text-lg text-gray-600">Size en uygun sigortayı bulmanıza yardımcı olalım</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              <button
                onClick={handleWhatsApp}
                className="group bg-gradient-to-br from-green-500 to-green-700 hover:from-green-600 hover:to-green-800 text-white rounded-2xl p-8 transition-all duration-500 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <MessageCircle className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-semibold mb-2">WhatsApp</h4>
                <p className="text-sm text-green-100">Anında mesaj</p>
              </button>
              <button
                onClick={handlePhone}
                className="group bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white rounded-2xl p-8 transition-all duration-500 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <Phone className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-semibold mb-2">Telefon</h4>
                <p className="text-sm text-blue-100">Hemen arayın</p>
              </button>
              <button
                onClick={handleEmail}
                className="group bg-gradient-to-br from-gray-700 to-gray-900 hover:from-gray-800 hover:to-gray-950 text-white rounded-2xl p-8 transition-all duration-500 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <Mail className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-xl font-semibold mb-2">E-posta</h4>
                <p className="text-sm text-gray-300">Detaylı bilgi alın</p>
              </button>
              <button
                onClick={handleInstagram}
                className="group bg-gradient-to-br from-purple-700 to-purple-900 hover:from-purple-800 hover:to-purple-950 text-white rounded-2xl p-8 transition-all duration-500 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <svg viewBox="0 0 24 24" className="w-12 h-12 mx-auto mb-4 group-hover:scale-110 transition-transform" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
                <h4 className="text-xl font-semibold mb-2">Instagram</h4>
                <p className="text-sm text-purple-100">Takip edin</p>
              </button>
            </div>
          </div>
        </section>
      </main>

      <button
        onClick={() => setShowChat((v) => !v)}
        aria-label="Sohbet Panelini Aç/Kapat"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 p-4 md:p-5 bg-blue-700 text-white rounded-full shadow-xl hover:bg-blue-800 transition-all duration-300 hover:scale-110"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {showChat && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-80 sm:w-96 md:w-[420px] max-h-[75vh] rounded-2xl shadow-2xl bg-white overflow-hidden animate-fade-in-up">
          <div className="bg-blue-900 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold">Albatros Risk Sigorta</span>
            </div>
            <button onClick={() => setShowChat(false)} className="p-1 hover:bg-white/10 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto max-h-[52vh] sm:max-h-[54vh]">
            <div className="bg-gray-100 rounded-xl shadow px-3 py-2 w-fit max-w-[85%]">
              <div className="text-xs font-semibold text-gray-800 mb-1">Albatros Risk Sigorta</div>
              <div className="text-gray-800">Merhaba, teklif almak için bize ulaşabilirsiniz.</div>
              <div className="text-[10px] text-gray-500 text-right mt-1">
                {new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
            
            <div className="grid grid-cols-4 gap-2 sm:gap-3">
              <button onClick={handleWhatsApp} aria-label="WhatsApp" className="h-10 sm:h-11 rounded-lg bg-green-600 text-white flex items-center justify-center hover:bg-green-700 transition">
                <MessageCircle className="w-5 h-5" />
              </button>
              <button onClick={handleEmail} aria-label="E-posta" className="h-10 sm:h-11 rounded-lg bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition">
                <Mail className="w-5 h-5" />
              </button>
              <button onClick={handleInstagram} aria-label="Instagram" className="h-10 sm:h-11 rounded-lg bg-purple-700 text-white flex items-center justify-center hover:bg-purple-800 transition">
                <svg viewBox="0 0 24 24" className="w-5 h-5" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
                </svg>
              </button>
              <button onClick={handlePhone} aria-label="Telefon" className="h-10 sm:h-11 rounded-lg bg-green-700 text-white flex items-center justify-center hover:bg-green-800 transition">
                <Phone className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="border-t border-gray-200 p-3 flex items-center gap-2 bg-white">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Mesajınızı yazın..."
              className="flex-1 h-10 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-sm"
            />
            <button onClick={handleSendChat} aria-label="Gönder" className="h-10 w-10 flex items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-700">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}


      {showContactForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 sm:px-8 py-6 flex items-center justify-between border-b border-blue-100">
              <h3 className="text-2xl font-bold text-white">Hızlı Danışmanlık</h3>
              <button
                onClick={() => setShowContactForm(false)}
                className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Ad Soyad</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                  placeholder="Ad ve soyadınız"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">E-posta</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                    placeholder="ornek@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Telefon</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                    placeholder="5XX XXX XX XX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sigorta Türü</label>
                <select
                  value={formData.service}
                  name="service"
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all"
                >
                  <option value="">Seçin</option>
                  {services.map((s, i) => (
                    <option key={i} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>

              

              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-2 text-green-700">
                  <Check className="w-5 h-5" />
                  <span>Başarıyla gönderildi! Size kısa sürede ulaşılacak.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
                  Bir hata oluştu. Lütfen tekrar deneyin.
                </div>
              )}

              <button
                type="submit"
                disabled={submitStatus === 'loading'}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:opacity-50 text-white font-semibold py-4 rounded-lg transition-all duration-300 hover:shadow-xl"
              >
                {submitStatus === 'loading' ? 'Gönderiliyor...' : 'Gönder'}
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-fade-in-up">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 px-6 sm:px-8 py-6 flex items-center justify-between border-b border-blue-100">
              <h3 className="text-2xl font-bold text-white">{selectedService.title}</h3>
              <button onClick={() => setSelectedService(null)} className="text-white hover:bg-white/20 p-2 rounded-lg transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center space-x-4">
                <div className={`bg-gradient-to-br ${selectedService.color} w-16 h-16 rounded-xl flex items-center justify-center shadow-lg`}>
                  {(() => { const Icon = selectedService.icon; return <Icon className="w-8 h-8 text-white" />; })()}
                </div>
                <div>
                  <p className="text-gray-600">{selectedService.desc}</p>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedService.details.map((d: string, i: number) => (
                  <li key={i} className="flex items-center space-x-2 bg-blue-50 border border-blue-100 text-blue-700 rounded-lg px-3 py-2">
                    <Check className="w-4 h-4" />
                    <span className="text-sm font-medium">{d}</span>
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <button onClick={handleWhatsApp} className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">WhatsApp ile Teklif Al</button>
                <button onClick={handlePhone} className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">Hemen Ara</button>
                <button onClick={() => { setShowContactForm(true); setSelectedService(null); setFormData({ ...formData, service: selectedService.title }); }} className="px-4 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition">Bilgilerini Bırak</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gradient-to-r from-gray-900 to-slate-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <img src={logoUrl} alt="Albatros Risk Sigorta" className="h-8 w-14 object-contain rounded-md" />
                <span className="text-xl font-bold">Albatros Risk Sigorta</span>
              </div>
              <p className="text-gray-400">Güvenle geleceğe adım atın.</p>
              <p className="mt-2 text-sm text-gray-400">Selami Ali Mahallesi Cumhuriyet Caddesi No:46 Kat:5 Üsküdar/İstanbul</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Bilgi</h4>
              <p className="text-sm text-gray-400">Profesyonel sigorta Aracılık hizmetleri</p>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} Albatros Risk Sigorta. Tüm hakları saklıdır.</p>
          <div className="mt-2 flex items-center justify-center gap-2 text-xs">
            <a
              href="https://teknotech.online"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-gray-700 transition"
            >
              TeknoTech tarafından yapıldı
            </a>
          </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
