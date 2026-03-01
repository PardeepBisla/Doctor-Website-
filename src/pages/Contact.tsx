import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://picsum.photos/seed/contact/1920/1080" 
            alt="Contact Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black tracking-tight"
          >
            Get in <span className="text-blue-500">Touch</span>
          </motion.h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Schedule your visit with Dr. Ashish Bhanot today. We are here to provide comprehensive medical care and support.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Contact Info */}
            <div className="space-y-12">
              <div className="space-y-8">
                <h2 className="text-3xl font-black text-slate-900">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                    <div className="size-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">Call Us</p>
                      <p className="text-xl font-black text-slate-900">+91 9210000084</p>
                      <p className="text-sm text-slate-500">Mon-Sat, 9AM-8PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                    <div className="size-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-white shrink-0">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-1">WhatsApp</p>
                      <p className="text-xl font-black text-slate-900">+91 9250000084</p>
                      <p className="text-sm text-slate-500">Instant Support</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-6 rounded-3xl bg-slate-50 border border-slate-100">
                    <div className="size-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-indigo-600 uppercase tracking-widest mb-1">Email Us</p>
                      <p className="text-xl font-black text-slate-900">info@aumclinics.com</p>
                      <p className="text-sm text-slate-500">24/7 Support</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-[2rem] bg-blue-50 border border-blue-100 space-y-4">
                <div className="flex items-center gap-3 text-blue-600">
                  <Clock size={20} />
                  <span className="font-black uppercase tracking-widest text-xs">Response Time</span>
                </div>
                <p className="text-slate-700 font-bold">
                  Our clinical coordinators typically respond within 12 hours.
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-100 border border-slate-100 p-8 md:p-12">
                <form className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-blue-600 focus:ring-0 transition-all text-slate-900 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        placeholder="+91 00000 00000"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-blue-600 focus:ring-0 transition-all text-slate-900 font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-blue-600 focus:ring-0 transition-all text-slate-900 font-bold"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Preferred Location</label>
                      <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-blue-600 focus:ring-0 transition-all text-slate-900 font-bold appearance-none">
                        <option>Dwarka, Delhi</option>
                        <option>South Delhi</option>
                        <option>Gurugram</option>
                        <option>Online Consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">Message / Health Concern</label>
                    <textarea 
                      rows={5}
                      placeholder="Briefly describe your concern..."
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-transparent focus:bg-white focus:border-blue-600 focus:ring-0 transition-all text-slate-900 font-bold resize-none"
                    ></textarea>
                  </div>

                  <button className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all flex items-center justify-center gap-3 group">
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    Submit Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
