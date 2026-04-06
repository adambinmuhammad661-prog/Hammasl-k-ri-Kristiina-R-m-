import { useState, useEffect } from 'react';
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  Navigation, 
  Share2, 
  Bookmark, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  Calendar,
  ShieldCheck,
  Stethoscope,
  HeartPulse
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const SERVICES = [
  {
    title: "Yleishammashoito",
    description: "Kattavat tarkastukset, paikkaukset ja hammaskiven poisto.",
    icon: <Stethoscope className="w-6 h-6" />,
  },
  {
    title: "Hammasproteetiikka",
    description: "Kruunut, sillat ja proteesit asiantuntemuksella.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    title: "Päivystys",
    description: "Nopea apu hammassärkyyn ja tapaturmiin.",
    icon: <HeartPulse className="w-6 h-6" />,
  }
];

const REVIEWS = [
  {
    name: "Matti V.",
    rating: 5,
    text: "Erittäin ammattitaitoinen ja ystävällinen palvelu. Suosittelen lämpimästi!",
    date: "2 viikkoa sitten"
  },
  {
    name: "Sari K.",
    rating: 5,
    text: "Kristiina on paras hammaslääkäri, jolla olen käynyt. Pelkopotilaana tunsin oloni turvalliseksi.",
    date: "1 kuukausi sitten"
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Hammaslääkäri Kristiina Rämö',
        text: 'Hammaslääkäri Helsingissä - Kaikukatu 2',
        url: window.location.href,
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <HeartPulse className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight tracking-tight">Kristiina Rämö</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">Hammaslääkäri</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#palvelut" className="text-sm font-medium hover:text-blue-600 transition-colors">Palvelut</a>
            <a href="#arvostelut" className="text-sm font-medium hover:text-blue-600 transition-colors">Arvostelut</a>
            <a href="#yhteystiedot" className="text-sm font-medium hover:text-blue-600 transition-colors">Yhteystiedot</a>
            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all shadow-md shadow-blue-100 active:scale-95">
              Varaa aika
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#palvelut" onClick={() => setIsMenuOpen(false)} className="text-xl font-semibold">Palvelut</a>
              <a href="#arvostelut" onClick={() => setIsMenuOpen(false)} className="text-xl font-semibold">Arvostelut</a>
              <a href="#yhteystiedot" onClick={() => setIsMenuOpen(false)} className="text-xl font-semibold">Yhteystiedot</a>
              <button className="bg-blue-600 text-white py-4 rounded-2xl text-lg font-bold shadow-xl shadow-blue-100">
                Varaa aika
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent rounded-l-[100px]" />
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <CheckCircle2 className="w-3 h-3" />
              Vastaanotto Helsingin sydämessä
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
              Hammaslääkäri <br />
              <span className="text-blue-600">Kristiina Rämö</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-md leading-relaxed">
              Yksilöllistä ja hellävaraista hammashoitoa Helsingin Kalliossa. 
              Tervetuloa asiantuntevaan ja turvalliseen hoitoon.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group">
                Varaa aika verkossa
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2">
                <Phone className="w-5 h-5 text-blue-600" />
                Soita nyt
              </button>
            </div>

            {/* Quick Actions */}
            <div className="mt-12 flex items-center gap-6 border-t border-slate-100 pt-8">
              <button onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=Kaikukatu+2+00530+Helsinki', '_blank')} className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                  <Navigation className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reittiohjeet</span>
              </button>
              <button onClick={handleShare} className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                  <Share2 className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Jaa</span>
              </button>
              <button className="flex flex-col items-center gap-2 group">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                  <Bookmark className="w-5 h-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Tallenna</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-[40px] overflow-hidden shadow-2xl shadow-blue-100 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern dental clinic" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-slate-50 max-w-[200px]">
              <div className="flex items-center gap-1 text-yellow-400 mb-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm font-bold leading-tight">"Paras hammaslääkäri Helsingissä"</p>
              <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">Google Arvostelut</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="palvelut" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Palvelumme</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Tarjoamme monipuoliset ja laadukkaat hammaslääkäripalvelut kaikenikäisille potilaille.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section id="yhteystiedot" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Yhteystiedot & Sijainti</h2>
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Osoite</p>
                  <p className="text-slate-600">Kaikukatu 2, 00530 Helsinki</p>
                  <button onClick={() => window.open('https://www.google.com/maps/dir/?api=1&destination=Kaikukatu+2+00530+Helsinki', '_blank')} className="text-blue-600 text-sm font-bold mt-2 hover:underline">Avaa kartalla</button>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Aukioloajat</p>
                  <div className="text-slate-600 space-y-1 mt-1">
                    <p className="flex justify-between w-48"><span>Ma - To</span> <span className="font-medium">08:00 - 16:00</span></p>
                    <p className="flex justify-between w-48"><span>Pe</span> <span className="font-medium">08:00 - 14:00</span></p>
                    <p className="flex justify-between w-48 text-slate-400"><span>La - Su</span> <span className="font-medium">Suljettu</span></p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-lg">Puhelin</p>
                  <p className="text-slate-600">Lisää puhelinnumero</p>
                  <p className="text-xs text-slate-400 mt-1 italic">Soita ja varaa aika suoraan</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-[40px] shadow-2xl shadow-blue-100/50 border border-white h-[400px] relative overflow-hidden">
            {/* Placeholder for Map */}
            <div className="absolute inset-0 bg-slate-100 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4 animate-bounce" />
                <p className="font-bold text-slate-400">Kaikukatu 2, 00530 Helsinki</p>
                <p className="text-xs text-slate-400 mt-2">Karttanäkymä tulossa pian</p>
              </div>
            </div>
            {/* Overlay button */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
              <button onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=Hammaslääkäri+Kristiina+Rämö+Kaikukatu+2+Helsinki', '_blank')} className="bg-white px-6 py-3 rounded-2xl shadow-lg border border-slate-100 font-bold text-sm flex items-center gap-2 hover:bg-slate-50 transition-all">
                <Navigation className="w-4 h-4 text-blue-600" />
                Hae reittiohjeet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="arvostelut" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Mitä potilaamme sanovat</h2>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                </div>
                <span className="font-bold text-lg">4.9 / 5</span>
                <span className="text-slate-400 text-sm">perustuen Google-arvosteluihin</span>
              </div>
            </div>
            <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center gap-2">
              Kirjoita arvostelu
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {REVIEWS.map((review, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 relative">
                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-slate-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold">{review.name}</span>
                  <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 bg-blue-600 text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 border-8 border-white rounded-full" />
          <div className="absolute bottom-10 right-10 w-96 h-96 border-8 border-white rounded-full" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">Valmiina hymyilemään?</h2>
          <p className="text-xl text-blue-100 mb-12 leading-relaxed">
            Varaa aikasi jo tänään ja koe ammattitaitoinen hammashoito miellyttävässä ympäristössä.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all shadow-2xl shadow-blue-900/20 active:scale-95">
              Varaa aika verkossa
            </button>
            <button className="bg-blue-700 text-white border border-blue-500 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-blue-800 transition-all active:scale-95">
              Soita: Lisää numero
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <HeartPulse className="w-5 h-5" />
            </div>
            <span className="font-bold tracking-tight">Kristiina Rämö</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 Hammaslääkäri Kristiina Rämö. Kaikki oikeudet pidätetään.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Navigation className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-blue-600 transition-colors"><Share2 className="w-5 h-5" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
