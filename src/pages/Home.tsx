import { motion } from 'motion/react';
import { Shield, Award, Users, Activity, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-slate-50">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent z-10"></div>
          <img 
            src="https://picsum.photos/seed/medical/1920/1080" 
            alt="Medical Background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                </span>
                World Leader in Complex Fistula Surgery
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] tracking-tight">
                Restoring Health with <span className="text-blue-600">Precision</span> & Care.
              </h1>
              
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                Dr. Ashish Bhanot is a world-renowned expert in Ano-Proctology, pioneering minimally invasive techniques for complex recurrent fistula-in-ano.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link 
                  to="/contact" 
                  className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 group"
                >
                  Book Consultation
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all border border-slate-200 flex items-center gap-2">
                  <div className="size-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <Play size={16} fill="currentColor" />
                  </div>
                  Watch Success Stories
                </button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-4">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                      alt="Patient" 
                      className="size-12 rounded-full border-4 border-white object-cover"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">10,000+ Happy Patients</p>
                  <p className="text-xs text-slate-500">Trusted by families worldwide</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-blue-600/5 rounded-full blur-3xl"></div>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl border-[12px] border-white">
                <img 
                  src="https://dl.dropboxusercontent.com/scl/fi/hg0uxxbfcprnu9k240vcj/OIP-1.webp" 
                  alt="Dr Ashish Bhanot - Fistula Specialist in Delhi" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Floating Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 max-w-[240px]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="size-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
                    <Award size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900">25+</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Years Experience</p>
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Pioneering advanced proctology treatments with international standards.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { label: 'Successful Surgeries', value: '10,000+', icon: Activity },
              { label: 'Research Papers', value: '50+', icon: Shield },
              { label: 'Expert Specialists', value: '15+', icon: Users },
              { label: 'Success Rate', value: '98%', icon: Award },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-4">
                <div className="size-16 mx-auto rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <stat.icon size={32} />
                </div>
                <div>
                  <p className="text-4xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-black text-slate-900">Our Specializations</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              We provide advanced, minimally invasive treatments for a range of proctological conditions with a focus on quick recovery.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Complex Fistula', desc: 'Expert surgical solutions for recurrent and multi-tract fistula cases.' },
              { title: 'Piles (Hemorrhoids)', desc: 'Pain-free laser treatments for internal and external hemorrhoids.' },
              { title: 'Anal Fissure', desc: 'Effective management and laser surgery for chronic anal fissures.' },
              { title: 'Pilonidal Sinus', desc: 'Advanced flap techniques and laser closure for permanent relief.' },
            ].map((spec, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all group">
                <div className="size-14 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">{spec.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">{spec.desc}</p>
                <Link to="/treatments" className="text-blue-600 font-bold text-sm flex items-center gap-2">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-8">
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Ready to live a pain-free life?
          </h2>
          <p className="text-blue-100 text-xl">
            Schedule your consultation today and take the first step towards recovery with world-class medical expertise.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/contact" 
              className="w-full sm:w-auto bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-lg shadow-2xl hover:bg-slate-50 transition-all"
            >
              Book Appointment Now
            </Link>
            <a 
              href="tel:+919210000084" 
              className="w-full sm:w-auto bg-blue-500 text-white border-2 border-blue-400 px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-400 transition-all"
            >
              Call +91 9210000084
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
