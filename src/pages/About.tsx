import { motion } from 'motion/react';
import { Award, BookOpen, GraduationCap, Heart, CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-blue-600/10 rounded-[3rem] blur-2xl"></div>
              <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-[2.5rem] shadow-2xl border-8 border-white">
                <img 
                  src="https://storage.googleapis.com/ai-studio-bucket-946852852754-us-west1/doctor/Dr-Ashish-bhanot.png" 
                  alt="Dr Ashish Bhanot - Fistula Specialist in Delhi" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h2 className="text-blue-600 font-black uppercase tracking-widest text-sm">Founder Chairman, Aum Clinics</h2>
                <h1 className="text-5xl font-black text-slate-900 leading-tight">Dr. Ashish Bhanot</h1>
                <p className="text-xl text-slate-600 leading-relaxed">
                  A pioneer in advanced minimally invasive proctology with over two decades of transformative surgical care.
                </p>
              </div>

              <div className="space-y-6 text-slate-600 leading-relaxed">
                <p>
                  Dr. Ashish Bhanot is a distinguished name in the field of surgical gastroenterology and robotic surgery. With a career spanning over 25 years, he has pioneered several advanced techniques in minimally invasive procedures, bringing international standards of care to thousands of patients.
                </p>
                <p>
                  His expertise lies in treating complex GI conditions, metabolic disorders, and advanced proctology using state-of-the-art technology. He is particularly recognized for his work in complex fistula surgery, where he has achieved one of the highest success rates globally.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                    <Award size={20} />
                  </div>
                  <span className="font-bold text-slate-900">Board Certified</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                    <GraduationCap size={20} />
                  </div>
                  <span className="font-bold text-slate-900">Fellow of FACS</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900">Key Achievements</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                year: '2023', 
                title: 'Best Robotic Surgeon', 
                desc: 'Recognized by the International Surgical Forum for excellence in innovation.',
                icon: Award
              },
              { 
                year: '2021', 
                title: 'Excellence in Laparoscopy', 
                desc: 'Awarded the National Medical Vanguard trophy for 5000+ single-incision surgeries.',
                icon: BookOpen
              },
              { 
                year: 'Life Member', 
                title: 'American College of Surgeons', 
                desc: 'Elected fellow and regular speaker at annual clinical congresses.',
                icon: Heart
              }
            ].map((item, i) => (
              <div key={i} className="p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl transition-all">
                <div className="size-14 rounded-2xl bg-blue-600 flex items-center justify-center text-white mb-6">
                  <item.icon size={28} />
                </div>
                <p className="text-blue-600 font-black text-xs uppercase tracking-widest mb-2">{item.year}</p>
                <h3 className="text-xl font-black text-slate-900 mb-4">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20">
            <div className="space-y-8">
              <h2 className="text-4xl font-black">Our Mission</h2>
              <p className="text-xl text-slate-400 leading-relaxed italic">
                "To provide compassionate, evidence-based surgical care using the most advanced technology, ensuring every patient returns to a healthy life with minimal pain and maximum dignity."
              </p>
              <ul className="space-y-4">
                {['Patient-Centric Care', 'Ethical Practice', 'Continuous Innovation'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-blue-500" />
                    <span className="font-bold">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-8">
              <h2 className="text-4xl font-black">Our Vision</h2>
              <p className="text-xl text-slate-400 leading-relaxed">
                "To set a global benchmark in gastrointestinal and robotic surgery through innovation, ethical practice, and continuous clinical research."
              </p>
              <div className="p-8 rounded-[2rem] bg-white/5 border border-white/10">
                <p className="text-blue-400 font-black mb-2">Global Destination</p>
                <p className="text-sm text-slate-400">
                  Making Aum Clinics a preferred choice for patients worldwide seeking definitive solutions for proctological disorders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
