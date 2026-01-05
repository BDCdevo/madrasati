
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { STAKEHOLDERS, FEATURES, ICONS } from './constants';

// Local Images
const IMAGES = {
  PUZZLE: './85fe9624-f640-4e96-9ea9-812871b1e151.jpg',
  PEOPLE: './b355f107-7eec-41ea-a75a-67fa2105614c.jpg',
  HELLO_GIRL: './2d2a4250-2fe8-4036-8674-917fe81dc451.jpg',
  SERVICE: './70bcb1d6-1dc3-40a1-9b01-4411a5bcc711.jpg',
  TECH: './68ada27f-dc17-4127-bd25-3925dbf55582.jpg',
  CLOUD: './1536571a-3d59-4f87-9000-e51cace25424.jpg'
};

const scrollToId = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const headerOffset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
  }
};

const useScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => scrollToId(id), 100);
    }
  }, [hash]);
};

const handleAnchorClick = (e: React.MouseEvent, id: string) => {
  e.preventDefault();
  scrollToId(id);
  window.history.pushState(null, '', `#${id}`);
};

// Animated Counter Component
const Counter = ({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime: number;
    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Scroll To Top Button
const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 500);
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 left-8 z-[150] bg-black text-white w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 hover:bg-white hover:text-black shadow-lg ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20 pointer-events-none'
      }`}
      aria-label="Scroll to top"
    >
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="m18 15-6-6-6 6" />
      </svg>
    </button>
  );
};

// Header Component
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'الرئيسية', id: 'hero' },
    { label: 'من نحن', id: 'about' },
    { label: 'المنظومة', id: 'ecosystem' },
    { label: 'المميزات', id: 'features' },
    { label: 'تواصل معنا', id: 'contact' },
  ];

  return (
    <header className={`fixed top-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'py-3' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`flex justify-between items-center bg-white border border-gray-200 px-6 py-4 transition-all duration-500 ${isScrolled ? 'shadow-md' : 'shadow-lg'}`}>

          {/* Logo */}
          <a href="#hero" onClick={(e) => handleAnchorClick(e, 'hero')} className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-black flex items-center justify-center text-white font-black text-xl transform group-hover:rotate-12 transition-transform">
              م
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-black tracking-tight">مدرستي</h1>
              <p className="text-[10px] font-bold text-gray-400 tracking-widest">MADRASTI</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
                className="text-sm font-bold text-gray-600 hover:text-black hover:line-through transition-all relative"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button className="bg-black text-white px-6 py-3 text-sm font-bold rounded-lg hover:bg-gray-800 transition-all duration-300">
              ابدأ الآن
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className={`w-6 h-0.5 bg-black transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`w-6 h-0.5 bg-black transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden bg-white border-t border-gray-100 transition-all duration-300 overflow-hidden ${mobileMenuOpen ? 'max-h-96 py-4' : 'max-h-0'}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => { handleAnchorClick(e, item.id); setMobileMenuOpen(false); }}
              className="block px-6 py-3 text-sm font-bold text-gray-600 hover:text-black hover:bg-gray-50 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};

// Marquee Component
const Marquee = () => (
  <div className="bg-black text-white py-4 overflow-hidden">
    <div className="marquee flex gap-16 text-sm font-black uppercase tracking-[0.3em]">
      <span>الطلاب • المعلمون • الإدارة • أولياء الأمور • السائقون • التقارير الذكية • الأمان • التكامل • المستقبل • </span>
      <span>الطلاب • المعلمون • الإدارة • أولياء الأمور • السائقون • التقارير الذكية • الأمان • التكامل • المستقبل • </span>
    </div>
  </div>
);

// Hero Section
const HeroSection = () => (
  <section id="hero" className="min-h-screen pt-32 pb-20 flex items-center relative overflow-hidden bg-white">
    <div className="absolute inset-0 bg-dots opacity-50"></div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row gap-16 items-center">

        {/* Text Content */}
        <div className="flex-1 text-center lg:text-right reveal">
          <div className="inline-block bg-gray-100 text-black px-4 py-2 text-sm font-bold mb-8 rounded-full">
            منصة تعليمية متكاملة
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.85] tracking-tighter mb-8">
            <span className="text-black">فكّر</span>
            <br />
            <span className="text-gray-300 italic">[</span>
            <span className="text-black">بالأفضل</span>
            <span className="text-gray-300 italic">]</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-xl mb-10 leading-relaxed mx-auto lg:mx-0">
            منصة <strong className="text-black">مدرستي</strong> تربط الطالب والمعلم والإدارة في مساحة عمل ذكية واحدة. نحن نعيد تعريف الإدارة التعليمية.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={(e) => handleAnchorClick(e, 'contact')}
              className="bg-black text-white px-10 py-5 text-sm font-black uppercase tracking-wider rounded-lg shadow-lg hover:shadow-md hover:translate-y-0.5 transition-all duration-300"
            >
              ابدأ رحلتك معنا
            </button>
            <button
              onClick={(e) => handleAnchorClick(e, 'about')}
              className="bg-white text-black px-10 py-5 text-sm font-black uppercase tracking-wider border border-gray-300 rounded-lg hover:bg-black hover:text-white transition-all duration-300"
            >
              اكتشف المزيد
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex-1 relative reveal" style={{ animationDelay: '0.3s' }}>
          <div className="relative">
            {/* Main Image */}
            <div className="bg-white border border-gray-200 p-3 rounded-xl shadow-xl transform hover:rotate-1 transition-transform duration-500">
              <img
                src={IMAGES.PUZZLE}
                alt="فريق العمل المتكامل"
                className="w-full h-auto"
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-black text-white p-6 rounded-lg shadow-lg">
              <p className="text-xs font-black uppercase tracking-widest">ربط جميع الأطراف</p>
            </div>

            {/* Stats Badge */}
            <div className="absolute -top-6 -left-6 bg-white text-black p-4 rounded-lg shadow-lg transform -rotate-3">
              <p className="text-3xl font-black"><Counter end={100} suffix="+" /></p>
              <p className="text-xs font-bold">مدرسة مشتركة</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// About Section
const AboutSection = () => (
  <section id="about" className="py-32 bg-gray-50 relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* Image */}
        <div className="relative order-2 lg:order-1">
          <div className="bg-white border border-gray-200 p-4 rounded-xl shadow-xl">
            <img
              src={IMAGES.SERVICE}
              alt="خدمة العملاء"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        {/* Content */}
        <div className="order-1 lg:order-2">
          <span className="text-black text-sm font-black uppercase tracking-widest">من نحن</span>
          <h2 className="text-5xl md:text-7xl font-black mt-4 mb-8 leading-tight">
            أبطال <br />
            <span className="italic">الخدمة التعليمية</span>
          </h2>
          <div className="w-20 h-1.5 bg-black mb-8"></div>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            نؤمن بأن التعليم يستحق أفضل التقنيات. منصة مدرستي صُممت لتكون الرابط الذكي بين جميع عناصر المنظومة التعليمية، من الطالب إلى المعلم إلى الإدارة وأولياء الأمور.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6">
            <div className="text-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <p className="text-3xl font-black"><Counter end={50} suffix="K+" /></p>
              <p className="text-sm font-bold text-gray-500">طالب</p>
            </div>
            <div className="text-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <p className="text-3xl font-black"><Counter end={2} suffix="K+" /></p>
              <p className="text-sm font-bold text-gray-500">معلم</p>
            </div>
            <div className="text-center p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <p className="text-3xl font-black"><Counter end={99} suffix="%" /></p>
              <p className="text-sm font-bold text-gray-500">رضا</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Ecosystem Section
const EcosystemSection = () => (
  <section id="ecosystem" className="py-32 bg-white relative">
    <div className="absolute inset-0 bg-dots opacity-30"></div>
    <div className="container mx-auto px-6 relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

        {/* Image */}
        <div className="lg:col-span-5 order-2 lg:order-1">
          <div className="bg-black p-2 rounded-xl shadow-xl">
            <img
              src={IMAGES.PEOPLE}
              alt="مجتمع مدرستي"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-7 order-1 lg:order-2">
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none mb-8">
            مرحباً
            <br />
            <span className="italic">بالجميع!</span>
          </h2>
          <div className="h-1.5 w-32 bg-black mb-12"></div>
          <p className="text-lg font-medium leading-relaxed max-w-xl mb-12 text-gray-600">
            نظامنا يجمع الكل في مكان واحد. من السائقين الذين يضمنون السلامة، إلى الموظفين الذين يديرون العمليات، وصولاً للطالب الذي هو قلب المنظومة.
          </p>

          {/* Stakeholders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STAKEHOLDERS.map((s, index) => (
              <div
                key={s.id}
                className="flex gap-5 items-start bg-white p-6 border border-gray-200 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-black group-hover:bg-black group-hover:text-white transition-colors">
                  {ICONS[s.icon]}
                </div>
                <div>
                  <h4 className="text-lg font-black mb-2">{s.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Features Section
const FeaturesSection = () => (
  <section id="features" className="py-32 bg-black text-white relative overflow-hidden">
    <div className="absolute inset-0 bg-stripes opacity-5 pointer-events-none"></div>

    {/* Decorative Elements */}
    <div className="absolute top-20 left-20 w-40 h-40 border border-white/10 rounded-full"></div>
    <div className="absolute bottom-20 right-20 w-60 h-60 border border-white/10 rounded-full"></div>

    <div className="container mx-auto px-6 relative z-10">
      <div className="flex flex-col lg:flex-row gap-20 items-center">

        {/* Content */}
        <div className="flex-1">
          <span className="text-gray-400 text-sm font-black uppercase tracking-widest">المميزات</span>
          <h2 className="text-5xl md:text-7xl font-black mb-16 tracking-tight leading-tight mt-4">
            المستقبل
            <br />
            <span className="italic underline underline-offset-8 decoration-4">متكامل.</span>
          </h2>

          <div className="space-y-8">
            {FEATURES.map((f, i) => (
              <div
                key={f.id}
                className="group flex gap-8 items-start border-b border-white/20 pb-8 hover:border-white transition-all duration-300"
              >
                <div className="w-14 h-14 border-2 border-white flex items-center justify-center text-lg font-black shrink-0 group-hover:bg-white group-hover:text-black transition-all">
                  0{i + 1}
                </div>
                <div>
                  <h5 className="text-xl font-black uppercase tracking-wider mb-3">{f.title}</h5>
                  <p className="text-gray-400 leading-relaxed max-w-md">{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="flex-1">
          <div className="border-2 border-white/50 p-4 rounded-xl relative">
            <img
              src={IMAGES.TECH}
              alt="التقنية المتطورة"
              className="w-full h-auto rounded-lg"
            />
            <div className="absolute -top-6 -right-6 bg-white text-black p-4 font-black text-xl italic rounded-lg shadow-lg">
              TECH
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Contact Section
const ContactSection = () => (
  <section id="contact" className="py-32 bg-white relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="flex flex-col lg:flex-row items-center gap-20">

        {/* Image */}
        <div className="flex-1">
          <div className="w-80 h-80 mx-auto relative">
            <img
              src={IMAGES.HELLO_GIRL}
              alt="تواصل معنا"
              className="relative z-10 w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center lg:text-right">
          <h2 className="text-7xl md:text-9xl lg:text-[12rem] font-black leading-none tracking-tighter mb-8 italic">
            قل
            <br />
            مرحباً!
          </h2>
          <p className="text-xl text-gray-600 max-w-lg mb-12 leading-relaxed mx-auto lg:mx-0">
            نحن هنا للإجابة على تساؤلاتكم وتطوير تجربتكم التعليمية. تواصلوا معنا الآن.
          </p>

          {/* Contact Form */}
          <div className="max-w-md mx-auto lg:mx-0 space-y-4">
            <input
              type="email"
              placeholder="بريدك الإلكتروني"
              className="w-full px-6 py-4 border border-gray-300 rounded-lg focus:shadow-md focus:border-gray-400 transition-all text-right bg-white"
            />
            <textarea
              placeholder="رسالتك..."
              rows={4}
              className="w-full px-6 py-4 border border-gray-300 rounded-lg focus:shadow-md focus:border-gray-400 transition-all text-right resize-none bg-white"
            ></textarea>
            <button className="w-full bg-black text-white px-8 py-5 text-sm font-black uppercase tracking-widest rounded-lg shadow-lg hover:shadow-md hover:translate-y-0.5 transition-all duration-300">
              أرسل رسالتك
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="py-20 bg-black text-white">
    <div className="container mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-white flex items-center justify-center text-black font-black text-xl">
              م
            </div>
            <div>
              <h3 className="text-2xl font-black">مدرستي</h3>
              <p className="text-xs text-gray-500 tracking-widest">MADRASTI PLATFORM</p>
            </div>
          </div>
          <p className="text-gray-400 max-w-sm leading-relaxed">
            منصة تعليمية متكاملة تربط جميع أطراف المنظومة التعليمية في مكان واحد.
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-black mb-6">روابط سريعة</h4>
          <ul className="space-y-3 text-gray-400">
            <li><a href="#about" onClick={(e) => handleAnchorClick(e, 'about')} className="hover:text-white hover:line-through transition-all">من نحن</a></li>
            <li><a href="#ecosystem" onClick={(e) => handleAnchorClick(e, 'ecosystem')} className="hover:text-white hover:line-through transition-all">المنظومة</a></li>
            <li><a href="#features" onClick={(e) => handleAnchorClick(e, 'features')} className="hover:text-white hover:line-through transition-all">المميزات</a></li>
            <li><a href="#contact" onClick={(e) => handleAnchorClick(e, 'contact')} className="hover:text-white hover:line-through transition-all">تواصل معنا</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-black mb-6">تواصل معنا</h4>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span dir="ltr">+966 500 000 000</span>
            </li>
            <li className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
              <span>hello@madrasti.sa</span>
            </li>
          </ul>

          {/* Social */}
          <div className="flex gap-4 mt-6">
            <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm">
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مدرستي
        </p>
        <div className="flex gap-6 text-sm text-gray-500">
          <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-white transition-colors">الشروط والأحكام</a>
        </div>
      </div>
    </div>
  </footer>
);

// Main Landing Page
const LandingPage = () => {
  useScrollToHash();

  return (
    <div className="min-h-screen relative">
      <Header />
      <ScrollToTopButton />
      <HeroSection />
      <Marquee />
      <AboutSection />
      <EcosystemSection />
      <FeaturesSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="*" element={<LandingPage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
