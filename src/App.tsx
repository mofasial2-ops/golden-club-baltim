/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Palmtree, 
  Waves, 
  Phone, 
  Users, 
  Calendar, 
  User, 
  MessageCircle,
  MapPin,
  Facebook,
  ChevronRight,
  Shield,
  CreditCard,
  CheckCircle,
  X
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-transparent flex items-center justify-center">
            <span className="text-gold font-black text-2xl tracking-tighter">GCB</span>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-xl tracking-wider text-gold uppercase leading-none">Golden Club</span>
            <span className="text-[10px] text-white/60 uppercase tracking-[0.2em] mt-1">Balteem</span>
          </div>
        </div>
        <a 
          href="#booking" 
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }}
          className="arabic-text bg-gold hover:bg-gold-light text-black px-6 py-2 rounded-lg font-bold transition-all shadow-lg active:scale-95"
        >
          احجز الآن
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=2000" 
          alt="Balteem Beach" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="flex justify-center mb-8">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="w-32 h-32 border-2 border-gold/30 rounded-full flex items-center justify-center p-4 backdrop-blur-sm bg-gold/5"
            >
              <span className="text-gold font-black text-5xl">GCB</span>
            </motion.div>
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter uppercase">
            Golden Club <span className="gold-text-gradient">Balteem</span>
          </h1>
          <p className="arabic-text text-xl md:text-2xl text-white/70 mb-12 leading-relaxed max-w-2xl mx-auto">
            نادي الرياضة والترفيه الأول في بلطيم. استمتع بتجربة صيفية فريدة على شاطئ البحر مباشرة.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="#booking" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="arabic-text gold-gradient text-black px-12 py-5 rounded-xl text-xl font-black transition-all shadow-[0_10px_30px_rgba(197,160,89,0.3)] hover:shadow-[0_15px_40px_rgba(197,160,89,0.4)] active:scale-95 flex items-center justify-center gap-3"
            >
              احجز تذكرتك الآن
              <ChevronRight className="w-6 h-6 rotate-180" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    {
      title: "دخول شامل",
      desc: "تذكرة واحدة تمنحك الدخول لجميع مرافق النادي والاستمتاع بالشاطئ.",
      icon: <Users className="w-10 h-10 text-gold" />
    },
    {
      title: "إطلالة مباشرة",
      desc: "موقع مميز جداً على البحر مباشرة للاستمتاع بمنظر الغروب الساحر.",
      icon: <Waves className="w-10 h-10 text-gold" />
    },
    {
      title: "أجواء عائلية",
      desc: "مكان هادئ ومناسب للعائلات لقضاء وقت ممتع وآمن.",
      icon: <Palmtree className="w-10 h-10 text-gold" />
    }
  ];

  return (
    <section className="py-32 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white/5 p-10 rounded-[2rem] border border-white/10 hover:border-gold/30 transition-all group"
            >
              <div className="mb-8 p-4 bg-gold/10 rounded-2xl w-fit group-hover:bg-gold/20 transition-colors">{f.icon}</div>
              <h3 className="arabic-text text-2xl font-bold mb-4 text-white">{f.title}</h3>
              <p className="arabic-text text-white/50 leading-relaxed text-lg">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TICKET_PRICE = 300;

const BookingForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    peopleCount: '1',
    customPeopleCount: '',
    phone: '',
    date: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [showFinalStep, setShowFinalStep] = useState(false);
  const [isInstapayOpened, setIsInstapayOpened] = useState(false);
  const [showWhatsAppWarning, setShowWhatsAppWarning] = useState(false);
  const successRef = useRef<HTMLDivElement>(null);

  const instapayUrl = "https://ipn.eg/S/mohamed_faysal/instapay/8i7mRS";

  const peopleCountNum = formData.peopleCount === '10+' 
    ? (parseInt(formData.customPeopleCount) || 0) 
    : parseInt(formData.peopleCount);
  const totalPrice = peopleCountNum * TICKET_PRICE;

  const getGroupedDays = () => {
    const months: { label: string, days: { value: string, label: string }[] }[] = [];
    const dayOptions: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' };
    const monthOptions: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - 2);
    
    for (let i = 0; i < 30; i++) {
      const date = new Date(startDate.getTime());
      date.setDate(startDate.getDate() + i);
      
      const monthLabel = date.toLocaleDateString('ar-EG', monthOptions);
      const dayData = {
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('ar-EG', dayOptions)
      };

      const existingMonth = months.find(m => m.label === monthLabel);
      if (existingMonth) {
        existingMonth.days.push(dayData);
      } else {
        months.push({ label: monthLabel, days: [dayData] });
      }
    }
    return months;
  };

  const groupedDays = getGroupedDays();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowPayment(true);
    setTimeout(() => {
      successRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleFinalize = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setShowFinalStep(true);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleOpenInstapay = () => {
    window.open(instapayUrl, '_blank');
    setIsInstapayOpened(true);
  };

  const handleConfirmWhatsApp = () => {
    setShowWhatsAppWarning(true);
  };

  const proceedToWhatsApp = () => {
    const currentDateTime = new Date().toLocaleString('ar-EG');
    const bookingDate = new Date(formData.date);
    const formattedBookingDate = bookingDate.toLocaleDateString('ar-EG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    const message = `مرحبا، لقد قمت بالدفع عبر InstaPay وأريد تأكيد حجز تذاكر لنادي Golden Club Balteem:
تاريخ الطلب: ${currentDateTime}
الاسم: ${formData.fullName}
عدد الأفراد: ${formData.peopleCount === '10+' ? formData.customPeopleCount : formData.peopleCount}
إجمالي المبلغ: ${totalPrice} جنيه
رقم الهاتف: ${formData.phone}
تاريخ الحجز: ${formattedBookingDate}

*مرفق مع هذه الرسالة صورة لعملية التحويل من InstaPay.*`;

    const url = `https://api.whatsapp.com/send?phone=201067888978&text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    setShowWhatsAppWarning(false);
  };

  return (
    <section id="booking" className="py-32 px-4 bg-stone-950 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px] -mr-64 -mt-64"></div>
      
      <div className="max-w-2xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="arabic-text text-5xl font-bold text-white mb-6">احجز تذكرتك الآن</h2>
          <p className="arabic-text text-white/50 text-lg">نادي الرياضة والترفيه - بلطيم</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/5 p-8 md:p-12 rounded-[3rem] border border-white/10 backdrop-blur-xl shadow-2xl"
        >
          <AnimatePresence mode="wait">
            {!showPayment ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit} 
                className="space-y-8"
              >
                <div className="bg-gold/10 p-4 rounded-2xl border border-gold/20 mb-8">
                  <p className="arabic-text text-gold font-bold text-center">
                    سعر التذكرة للفرد: {TICKET_PRICE} جنيه مصري
                  </p>
                </div>

                <div className="space-y-3">
                  <label className="arabic-text block text-sm font-bold text-gold/80 mr-2 uppercase tracking-widest">الاسم بالكامل</label>
                  <div className="relative">
                    <User className="absolute right-5 top-1/2 -translate-y-1/2 text-gold/50 w-6 h-6" />
                    <input 
                      required
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="أدخل اسمك الثلاثي"
                      className="arabic-text w-full bg-white/5 border border-white/10 rounded-2xl py-5 pr-14 pl-5 text-white placeholder:text-white/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all text-lg"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="arabic-text block text-sm font-bold text-gold/80 mr-2 uppercase tracking-widest">عدد الأفراد</label>
                      <div className="relative">
                        <Users className="absolute right-5 top-1/2 -translate-y-1/2 text-gold/50 w-6 h-6" />
                        <select 
                          name="peopleCount"
                          value={formData.peopleCount}
                          onChange={handleChange}
                          className="arabic-text w-full bg-white/5 border border-white/10 rounded-2xl py-5 pr-14 pl-5 text-white focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all appearance-none text-lg"
                        >
                          {[1,2,3,4,5,6,7,8,9,10].map(num => (
                            <option key={num} value={num} className="bg-stone-900">{num} {num === 1 ? 'فرد' : 'أفراد'}</option>
                          ))}
                          <option value="10+" className="bg-stone-900">أكثر من 10</option>
                        </select>
                      </div>
                    </div>

                    <AnimatePresence>
                      {formData.peopleCount === '10+' && (
                        <motion.div 
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="space-y-3 overflow-hidden"
                        >
                          <label className="arabic-text block text-sm font-bold text-gold/80 mr-2 uppercase tracking-widest">حدد عدد الأفراد</label>
                          <div className="relative">
                            <Users className="absolute right-5 top-1/2 -translate-y-1/2 text-gold/50 w-6 h-6" />
                            <input 
                              required
                              type="number" 
                              min="11"
                              name="customPeopleCount"
                              value={formData.customPeopleCount}
                              onChange={handleChange}
                              placeholder="أدخل العدد يدوياً"
                              className="arabic-text w-full bg-white/5 border border-white/10 rounded-2xl py-5 pr-14 pl-5 text-white placeholder:text-white/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all text-lg"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                  <div className="space-y-3">
                    <label className="arabic-text block text-sm font-bold text-gold/80 mr-2 uppercase tracking-widest">تاريخ الزيارة</label>
                    <div className="relative">
                      <Calendar className="absolute right-5 top-1/2 -translate-y-1/2 text-gold/50 w-6 h-6" />
                      <select 
                        required
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        className="arabic-text w-full bg-white/5 border border-white/10 rounded-2xl py-5 pr-14 pl-5 text-white focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all appearance-none text-lg"
                      >
                        <option value="" disabled className="bg-stone-900">اختر التاريخ</option>
                        {groupedDays.map(month => (
                          <optgroup key={month.label} label={month.label} className="bg-stone-900 text-gold font-bold">
                            {month.days.map(day => (
                              <option key={day.value} value={day.value} className="bg-stone-900 text-white font-normal">
                                {day.label}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="arabic-text block text-sm font-bold text-gold/80 mr-2 uppercase tracking-widest">رقم الهاتف</label>
                  <div className="relative">
                    <Phone className="absolute right-5 top-1/2 -translate-y-1/2 text-gold/50 w-6 h-6" />
                    <input 
                      required
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="01xxxxxxxxx"
                      className="arabic-text w-full bg-white/5 border border-white/10 rounded-2xl py-5 pr-14 pl-5 text-white placeholder:text-white/20 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all text-lg"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <div className="flex justify-between items-center mb-6 px-2">
                    <span className="arabic-text text-white/60">إجمالي المبلغ:</span>
                    <span className="arabic-text text-3xl font-black text-gold">{totalPrice} جنيه</span>
                  </div>
                  
                  <button 
                    type="submit"
                    className="arabic-text w-full gold-gradient text-black py-6 rounded-2xl text-2xl font-black transition-all shadow-[0_10px_30px_rgba(197,160,89,0.2)] hover:shadow-[0_15px_40px_rgba(197,160,89,0.3)] active:scale-95 flex items-center justify-center gap-4"
                  >
                    <ChevronRight className="w-8 h-8 rotate-180" />
                    متابعة الدفع
                  </button>
                </div>
              </motion.form>
            ) : (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8 text-center"
                ref={successRef}
              >
                <div className="w-24 h-24 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CreditCard className="w-12 h-12 text-gold" />
                </div>
                
                <h3 className="arabic-text text-3xl font-bold text-white">ملخص الحجز والدفع</h3>
                
                <div className="bg-white/5 rounded-3xl p-6 space-y-4 border border-white/10 text-right">
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="arabic-text text-white/50">الاسم:</span>
                    <span className="arabic-text text-white font-bold">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="arabic-text text-white/50">التاريخ:</span>
                    <span className="arabic-text text-white font-bold">{formData.date}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="arabic-text text-white/50">عدد الأفراد:</span>
                    <span className="arabic-text text-white font-bold">
                      {formData.peopleCount === '10+' ? formData.customPeopleCount : formData.peopleCount}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="arabic-text text-gold font-bold">المبلغ المطلوب:</span>
                    <span className="arabic-text text-2xl font-black text-gold">{totalPrice} جنيه</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {!showFinalStep ? (
                    <>
                      <p className="arabic-text text-white/70 leading-relaxed">
                        يرجى الضغط على الزر أدناه للتحويل عبر تطبيق <span className="text-gold font-bold">InstaPay</span>.
                      </p>
                      
                      <button 
                        onClick={handleFinalize}
                        disabled={isSubmitting}
                        className="arabic-text w-full bg-[#3b1e54] hover:bg-[#4d276d] text-white py-6 rounded-2xl text-2xl font-black transition-all shadow-xl flex items-center justify-center gap-4"
                      >
                        {isSubmitting ? (
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-8 h-8 border-4 border-white border-t-transparent rounded-full"
                          />
                        ) : (
                          <img src="https://www.instapay.eg/assets/images/logo.png" alt="InstaPay" className="h-8 brightness-0 invert" />
                        )}
                        الدفع عبر InstaPay
                      </button>
                    </>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      <div className="bg-gold/10 border-2 border-gold/30 p-8 rounded-3xl">
                        <p className="arabic-text text-gold font-black text-3xl leading-relaxed mb-4">
                          تنبيه أخير قبل الدفع:
                        </p>
                        <p className="arabic-text text-white font-bold text-xl leading-relaxed">
                          بعد إتمام التحويل في InstaPay، <span className="text-gold underline">يجب عليك العودة هنا</span> والضغط على الزر الأخضر "تأكيد الحجز عبر واتساب" لتأكيد حجزك.
                        </p>
                      </div>

                      <button 
                        onClick={handleOpenInstapay}
                        className="arabic-text text-white/60 hover:text-white transition-colors text-xl font-bold underline bg-white/5 py-4 px-8 rounded-2xl border border-white/10 hover:bg-white/10"
                      >
                        متابعة لفتح InstaPay والدفع الآن
                      </button>

                      {isInstapayOpened && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="pt-8 border-t border-white/10 mt-8 space-y-6"
                        >
                          <div className="bg-green-500/20 p-8 rounded-3xl border-2 border-green-500">
                            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <p className="arabic-text text-green-500 font-black text-3xl mb-4">تم تجهيز بيانات الحجز</p>
                            <p className="arabic-text text-white font-bold text-xl leading-relaxed">
                              بعد إرسال المبلغ في InstaPay، اضغط على الزر الأخضر بالأسفل لإرسال بيانات الحجز عبر واتساب لتأكيد حجزك نهائياً.
                            </p>
                          </div>

                          <div className="bg-red-500/20 p-6 rounded-2xl border border-red-500/50">
                            <div className="flex items-center gap-3 mb-2 justify-center">
                              <Shield className="w-6 h-6 text-red-500" />
                              <p className="arabic-text text-red-500 font-black text-xl">تنبيه هام جداً</p>
                            </div>
                            <p className="arabic-text text-white font-bold text-lg leading-relaxed">
                              يجب عليك إرفاق <span className="text-red-500 underline">صورة (لقطة شاشة)</span> لعملية التحويل الناجحة من InstaPay مع الرسالة التي ستظهر لك في واتساب. لن يتم تأكيد الحجز بدون الصورة.
                            </p>
                          </div>

                          <button 
                            onClick={handleConfirmWhatsApp}
                            className="arabic-text w-full bg-green-600 hover:bg-green-700 text-white py-8 rounded-2xl text-3xl font-black transition-all shadow-[0_10px_40px_rgba(22,163,74,0.3)] flex items-center justify-center gap-4 animate-pulse"
                          >
                            <MessageCircle className="w-8 h-8" />
                            تأكيد الحجز عبر واتساب
                          </button>
                          
                          <p className="arabic-text text-white/40 text-sm">
                            * سيتم فتح واتساب بالرسالة الجاهزة، يرجى إرسالها وإرفاق صورة التحويل يدوياً.
                          </p>
                        </motion.div>
                      )}
                  </motion.div>
                )}

                  <button 
                    onClick={() => {
                      setShowPayment(false);
                      setShowFinalStep(false);
                      setIsInstapayOpened(false);
                    }}
                    className="arabic-text text-white/40 hover:text-white transition-colors text-sm"
                  >
                    تعديل بيانات الحجز
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* WhatsApp Warning Popup */}
        <AnimatePresence>
          {showWhatsAppWarning && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowWhatsAppWarning(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative bg-stone-900 border border-white/10 rounded-[2.5rem] p-8 md:p-12 max-w-lg w-full shadow-2xl overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-2 bg-red-600"></div>
                
                <button 
                  onClick={() => setShowWhatsAppWarning(false)}
                  className="absolute top-6 left-6 text-white/20 hover:text-white transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                <div className="text-center space-y-8">
                  <div className="w-24 h-24 bg-red-600/20 rounded-full flex items-center justify-center mx-auto">
                    <Shield className="w-12 h-12 text-red-600" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="arabic-text text-3xl font-black text-white">تنبيه هام جداً</h3>
                    <p className="arabic-text text-white/70 text-xl leading-relaxed">
                      يرجى التأكد من <span className="text-red-500 font-black underline">إرفاق صورة التحويل</span> من InstaPay عند فتح تطبيق واتساب.
                    </p>
                    <p className="arabic-text text-white/50 text-lg">
                      لن يتم قبول الحجز أو مراجعته بدون إثبات الدفع.
                    </p>
                  </div>

                  <div className="pt-4 space-y-4">
                    <button 
                      onClick={proceedToWhatsApp}
                      className="arabic-text w-full bg-green-600 hover:bg-green-700 text-white py-6 rounded-2xl text-2xl font-black transition-all flex items-center justify-center gap-4 shadow-[0_10px_30px_rgba(22,163,74,0.3)]"
                    >
                      <MessageCircle className="w-8 h-8" />
                      فهمت، فتح واتساب الآن
                    </button>
                    
                    <button 
                      onClick={() => setShowWhatsAppWarning(false)}
                      className="arabic-text w-full text-white/40 hover:text-white transition-colors py-2 text-lg"
                    >
                      إلغاء
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black text-white py-24 px-4 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        <div className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gold rounded-xl flex items-center justify-center">
              <span className="text-black font-black text-2xl">GCB</span>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-2xl tracking-wider text-gold uppercase">Golden Club</span>
              <span className="text-xs text-white/40 uppercase tracking-[0.3em]">Balteem</span>
            </div>
          </div>
          <p className="arabic-text text-white/50 leading-relaxed text-lg">
            نادي الرياضة والترفيه الأول في بلطيم. وجهتك الفاخرة لقضاء أمتع الأوقات الصيفية.
          </p>
        </div>

        <div className="space-y-8">
          <h4 className="arabic-text text-xl font-bold text-gold uppercase tracking-widest">تواصل معنا</h4>
          <ul className="space-y-6">
            <li className="flex items-center gap-4 text-white/70 hover:text-gold transition-colors">
              <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10">
                <Phone className="w-5 h-5" />
              </div>
              <span className="ltr text-xl font-medium">01067888978</span>
            </li>
            <li className="flex items-center gap-4 text-white/70 hover:text-gold transition-colors">
              <a 
                href="https://maps.app.goo.gl/McxAPQQWwmLFU8fb8" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-4 w-full"
              >
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center border border-white/10 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="arabic-text text-lg">بلطيم، كفر الشيخ، مصر</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-8">
          <h4 className="arabic-text text-xl font-bold text-gold uppercase tracking-widest">تابعنا</h4>
          <div className="flex gap-6">
            <a href="https://www.facebook.com/share/1B93zy8yXg/" target="_blank" rel="noopener noreferrer" className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 hover:bg-gold hover:text-black hover:border-gold transition-all duration-300">
              <Facebook className="w-7 h-7" />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-10 border-t border-white/5 text-center">
        <p className="arabic-text text-white/30 text-sm tracking-widest uppercase">
          © 2026 Golden Club Balteem - Sports and Recreation Club. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-amber-200 selection:text-amber-900">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
}
