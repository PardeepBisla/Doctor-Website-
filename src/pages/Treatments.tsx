import { motion } from 'motion/react';
import { Shield, Activity, Zap, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Treatments = () => {
  const treatments = [
    {
      id: 'fistula',
      title: 'Complex Fistula Surgery',
      desc: 'World-leading expertise in recurrent and multi-tract fistula-in-ano cases using minimally invasive techniques.',
      features: ['95%+ Success Rate', 'Sphincter-Sparing Surgery', 'VAAFT Visualization', 'Minimal Pain'],
      icon: Activity,
      color: 'blue'
    },
    {
      id: 'piles',
      title: 'Laser Piles Treatment',
      desc: 'Advanced Laser Hemorrhoidoplasty (LHP) for pain-free recovery and zero blood loss.',
      features: ['No Cuts, No Stitches', '24-Hour Recovery', 'Grade III & IV Piles', 'Daycare Procedure'],
      icon: Zap,
      color: 'emerald'
    },
    {
      id: 'fissure',
      title: 'Anal Fissure Management',
      desc: 'Precision laser techniques to address sphincter hypertonia and provide immediate relief.',
      features: ['Immediate Pain Relief', 'Sphincter Preservation', 'No Incontinence Risk', 'Quick Healing'],
      icon: Shield,
      color: 'indigo'
    },
    {
      id: 'pilonidal',
      title: 'Pilonidal Sinus Surgery',
      desc: 'Innovative flap techniques and laser closure to prevent recurrence and ensure aesthetic healing.',
      features: ['Minimal Scarring', 'Low Recurrence Rate', 'Advanced Flap Repair', 'Fast Return to Work'],
      icon: Heart,
      color: 'rose'
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black tracking-tight"
          >
            Advanced <span className="text-blue-200">Treatments</span>
          </motion.h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Specialized, minimally invasive solutions for complex colorectal conditions. Get back to your life with faster recovery.
          </p>
        </div>
      </section>

      {/* Treatment Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {treatments.map((item, i) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-2xl transition-all"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className={`size-20 shrink-0 rounded-3xl bg-${item.color}-100 flex items-center justify-center text-${item.color}-600 group-hover:bg-${item.color}-600 group-hover:text-white transition-all`}>
                    <item.icon size={40} />
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-2xl font-black text-slate-900 mb-4">{item.title}</h3>
                      <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {item.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <div className={`size-2 rounded-full bg-${item.color}-500`}></div>
                          <span className="text-sm font-bold text-slate-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Link 
                      to="/contact" 
                      className={`inline-flex items-center gap-2 font-black text-sm text-${item.color}-600 group-hover:translate-x-2 transition-transform`}
                    >
                      Consult Specialist <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900 leading-tight">
                Pioneering <span className="text-blue-600">Laser Technology</span> in Proctology
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                At Aum Clinics, we use state-of-the-art laser equipment and 3D visualization tools to ensure the highest precision in every surgery. Our "Sphincter-Sparing" approach minimizes tissue damage and ensures zero risk of incontinence.
              </p>
              <div className="space-y-4">
                {[
                  'Video-Assisted Anal Fistula Treatment (VAAFT)',
                  'Laser Hemorrhoidoplasty (LHP)',
                  'FiLaC™ (Fistula Laser Closure)',
                  'Laser Fissurectomy'
                ].map((tech) => (
                  <div key={tech} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
                    <div className="size-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                      <Zap size={16} />
                    </div>
                    <span className="font-bold text-slate-900">{tech}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-600/5 rounded-[3rem] blur-3xl"></div>
              <img 
                src="https://picsum.photos/seed/surgery/800/1000" 
                alt="Advanced Medical Equipment" 
                className="relative z-10 w-full rounded-[2.5rem] shadow-2xl border-8 border-white"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Treatments;
