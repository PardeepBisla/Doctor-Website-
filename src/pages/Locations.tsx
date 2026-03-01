import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Navigation } from 'lucide-react';

const Locations = () => {
  const clinics = [
    {
      name: 'Dwarka, Delhi (Main Branch)',
      address: 'Sector 12, Main Road, Near City Centre Mall, New Delhi - 110075',
      phone: '+91 9210000084',
      timing: 'Mon - Sat: 08:00 AM - 09:00 PM',
      mapUrl: 'https://picsum.photos/seed/map1/800/600',
      tag: 'Main Branch'
    },
    {
      name: 'South Delhi Branch',
      address: 'Greater Kailash Part II, M-Block Market, New Delhi - 110048',
      phone: '+91 9250000084',
      timing: 'Mon - Sat: 09:00 AM - 08:00 PM',
      mapUrl: 'https://picsum.photos/seed/map2/800/600',
      tag: 'Specialty Center'
    },
    {
      name: 'Gurugram Branch',
      address: 'Sector 45, Near Huda City Center, Gurugram, Haryana - 122002',
      phone: '+91 9710000084',
      timing: 'Mon - Sat: 08:30 AM - 09:30 PM',
      mapUrl: 'https://picsum.photos/seed/map3/800/600',
      tag: 'Corporate Wellness'
    }
  ];

  return (
    <div className="pt-24">
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-5xl font-black text-slate-900">Our Clinic Locations</h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Find the nearest Aum Clinics branch for professional medical care. We offer state-of-the-art facilities across Delhi and Gurugram.
            </p>
          </div>

          <div className="space-y-12">
            {clinics.map((clinic, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col lg:flex-row"
              >
                <div className="lg:w-1/2 p-10 md:p-16 space-y-8">
                  <div className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-xs font-black uppercase tracking-widest">
                    {clinic.tag}
                  </div>
                  <h2 className="text-3xl font-black text-slate-900">{clinic.name}</h2>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        <MapPin size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 mb-1">Address</p>
                        <p className="text-slate-600 leading-relaxed">{clinic.address}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 mb-1">Contact</p>
                        <p className="text-slate-600 leading-relaxed">{clinic.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="size-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                        <Clock size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 mb-1">Timing</p>
                        <p className="text-slate-600 leading-relaxed">{clinic.timing}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <button className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-xl shadow-blue-200">
                      <Navigation size={18} />
                      Get Directions
                    </button>
                    <a href={`tel:${clinic.phone}`} className="bg-white text-slate-900 px-8 py-4 rounded-2xl font-bold border border-slate-200 hover:bg-slate-50 transition-all">
                      Call Clinic
                    </a>
                  </div>
                </div>
                
                <div className="lg:w-1/2 h-80 lg:h-auto relative">
                  <img 
                    src={clinic.mapUrl} 
                    alt={`Map of ${clinic.name}`} 
                    className="w-full h-full object-cover grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-blue-600/10 pointer-events-none"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
