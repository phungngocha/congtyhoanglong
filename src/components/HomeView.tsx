import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  MapPin, 
  Award, 
  Compass, 
  Users, 
  ShieldCheck, 
  Eye, 
  Rocket, 
  Star, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Briefcase
} from 'lucide-react';
import { PageId, Language } from '../types';
import { METRICS, STRATEGIC_PILLARS, FACTORIES } from '../data';

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export default function HomeView({ setCurrentPage, language }: HomeViewProps) {
  // Strategic pillar active tab logic
  const [activePillarId, setActivePillarId] = React.useState('vision');

  const activePillar = STRATEGIC_PILLARS.find(p => p.id === activePillarId) || STRATEGIC_PILLARS[0];

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye': return <Eye className="h-8 w-8 text-industrial-blue-600" />;
      case 'Rocket': return <Rocket className="h-8 w-8 text-industrial-blue-600" />;
      case 'Star': return <Star className="h-8 w-8 text-industrial-blue-600" />;
      default: return <Award className="h-8 w-8 text-industrial-blue-600" />;
    }
  };

  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldCheck className="h-10 w-10 text-industrial-blue-600" />;
      case 'Compass': return <Compass className="h-10 w-10 text-industrial-blue-600" />;
      case 'Users': return <Users className="h-10 w-10 text-industrial-blue-600" />;
      default: return <Award className="h-10 w-10 text-industrial-blue-600" />;
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* Immersive Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-industrial-blue-900">
        {/* Background image & overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Hoang Long Industrial Factory" 
            className="w-full h-full object-cover opacity-50 scale-105 transition-all duration-1000"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFVsCGIylxsbyZ1pzMprhl2Bdal4nMW_6pRM0wazgsLkc8Zsw8_MExrZJDNGhvOqd0M16U8rIyIzRn_zW61fP7AVZsBnzr2icMgdpGF0OO4BEq5y3-72rDM4tvXRQizBCNd2gQwmKRwZRQmhTLI3AsxjxNw1ufZfELdAs2BQJzDYvoW1g2bboOLfD3FhlLFgtQ8Uj5V9lqt6OZsQ9ucrbW94SbJbAfPFCGxY3Ql5qKcV_6P2jRCdvTtxwe5iOccOBU3aK3XuUxVDA" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-industrial-blue-900/85 via-industrial-blue-900/60 to-industrial-blue-900/95" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="max-w-3xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="h-[2px] w-8 bg-industrial-blue-600" />
              <span className="font-mono text-xs sm:text-sm font-bold text-industrial-blue-600 tracking-widest uppercase">
                INVESTMENT & PRODUCTION JSC
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight tracking-tight"
            >
              {language === 'vi' ? (
                <>Hoàng Long - Đối tác chiến lược, <br className="hidden sm:inline" />đồng hành cùng thịnh vượng</>
              ) : (
                <>Hoang Long - Strategic partner, <br className="hidden sm:inline" />accompanying prosperity</>
              )}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed font-light"
            >
              {language === 'vi' ? (
                "Dẫn đầu trong lĩnh vực sản xuất và đầu tư hạ tầng công nghiệp với cam kết vững chắc về chất lượng, an toàn và sự phát triển bền vững tại Hưng Yên."
              ) : (
                "Leading industrial production and manufacturing infrastructure integration with a robust dedication to quality, safety, and sustainable development in Hung Yen."
              )}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => { setCurrentPage('projects_careers'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-industrial-blue-600 hover:bg-industrial-blue-600/90 text-white px-8 py-4 font-sans font-semibold rounded transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-industrial-blue-600/20"
              >
                {language === 'vi' ? "KHÁM PHÁ DỰ ÁN" : "EXPLORE PROJECTS"}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => {
                  const contactSection = document.getElementById('contact-form-section');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  } else {
                    setCurrentPage('projects_careers');
                    setTimeout(() => {
                      document.getElementById('contact-form-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }
                }}
                className="border border-white/60 hover:border-white text-white hover:bg-white/10 px-8 py-4 font-sans font-semibold rounded transition-all duration-300"
              >
                {language === 'vi' ? "HỢP TÁC CHIẾN LƯỢC" : "STRATEGIC PARTNERSHIP"}
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Quick Key Indicators for B2B Integrity */}
        <div className="absolute bottom-10 right-8 lg:right-16 z-20 hidden lg:block">
          <div className="flex gap-12 text-white border-l border-industrial-blue-600 pl-8">
            <div>
              <div className="font-sans font-extrabold text-3xl text-white">20+</div>
              <div className="font-mono text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
                {language === 'vi' ? "NĂM KINH NGHIỆM" : "YEARS EXPERIENCE"}
              </div>
            </div>
            <div>
              <div className="font-sans font-extrabold text-3xl text-white">100%</div>
              <div className="font-mono text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
                {language === 'vi' ? "AN TOÀN & CHẤT LƯỢNG" : "SAFETY & QUALITY"}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Strategic Location Details Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs font-bold text-industrial-blue-600 tracking-widest uppercase block">
                {language === 'vi' ? "VỊ TRÍ CHIẾN LƯỢC" : "STRATEGIC POSITION"}
              </span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl text-industrial-blue-900 leading-tight">
                {language === 'vi' ? "Thế mạnh địa kinh tế tại Hưng Yên" : "Strategic Geo-economic Assets in Hung Yen"}
              </h2>
              <div className="w-16 h-[3px] bg-industrial-blue-600" />
              
              <p className="font-sans text-base text-gray-600 leading-relaxed">
                {language === 'vi' ? (
                  "Hoàng Long JSC tọa lạc tại vị trí đắc địa của tỉnh Hưng Yên, cửa ngõ quan trọng của vùng kinh tế trọng điểm Bắc Bộ. Với hạ tầng giao thông kết nối trực tiếp đến các cảng biển lớn và thủ đô Hà Nội, chúng tôi tạo ra lợi thế cạnh tranh vượt trội cho các đối tác trong chuỗi cung ứng toàn cầu."
                ) : (
                  "Hoang Long JSC is located in a prime geographical location in Hung Yen province, the key gateway to the Northern Key Economic Zone of Vietnam. Connected directly to major shipping ports and Hanoi Capital via highways, we provide supreme convenience for global B2B supply chains."
                )}
              </p>
              
              <p className="font-sans text-sm text-gray-500 leading-relaxed">
                {language === 'vi' ? (
                  "Chúng tôi không chỉ đầu tư xây lắp nhà máy thông thường, mà tích cực kiến tạo một nền tảng dịch vụ khép kín từ kho bãi chuẩn, cơ điện đồng bộ đến tư vấn pháp lý bàn giao toàn diện."
                ) : (
                  "We do not merely construct industrial warehouses; we engineer highly integrated ecosystem services comprising modern fire safety, stable power, and thorough legal onboarding."
                )}
              </p>
            </div>

            <div className="lg:col-span-7 relative">
              <div className="absolute -inset-4 border border-industrial-blue-600/10 rounded-lg -z-10 bg-gray-50" />
              <img 
                alt="Industrial location overlay development" 
                className="w-full h-[400px] object-cover rounded shadow-xl grayscale-[0.1] hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGHjgDY0OYD7WAwTie2C7F73mthLeVoLKAHsZY80GeOCTjr8a2yI2PDRrVqvjP7ivyYYk4dn3r3S-iYve8KJ6mkfIRfYaqmxG2cZ74HmunB4qc-Wa7omwecWd1i-e4tWi70ZZXce1fH6NlGGy4C9Xeu6DbVkvVBxs0DhMpj0AntHuVPzIXwIBJQ3pfPz_AZeWXprK-_luKdxWougZ8xbcwxix3PY9gAUwkNz3l4mpR0TY6QOZVI3CfoyYjJWlrBz8kW6GfxxrWrCE" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics / Value Propositions Section */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {METRICS.map((metric, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded border border-gray-200/80 hover:shadow-md hover:border-industrial-blue-600/30 transition-all duration-300"
              >
                <div className="mb-6 inline-flex p-3 bg-gray-50 rounded">
                  {getMetricIcon(metric.icon)}
                </div>
                <div className="font-mono text-xs font-bold text-industrial-blue-600 tracking-wider mb-2">
                  {metric.value}
                </div>
                <h3 className="font-sans font-bold text-xl text-industrial-blue-900 mb-3">
                  {language === 'vi' ? metric.titleVi : metric.titleEn}
                </h3>
                <p className="font-sans text-sm text-gray-600 leading-relaxed">
                  {language === 'vi' ? metric.descriptionVi : metric.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Factories Portfolio Showcase */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="font-mono text-xs font-bold text-industrial-blue-600 tracking-widest uppercase">
              {language === 'vi' ? "CƠ SỞ HẠ TẦNG SẢN XUẤT" : "MANUFACTURING INFRASTRUCTURE"}
            </span>
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-gray-900 mt-2">
              {language === 'vi' ? "Hệ thống nhà máy hiện đại" : "State-of-the-Art Factory Systems"}
            </h2>
            <div className="w-16 h-[3px] bg-industrial-blue-600 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {FACTORIES.map((factory) => (
              <div 
                key={factory.id}
                className="relative overflow-hidden group rounded-lg shadow-md aspect-[16/10] bg-industrial-blue-900"
              >
                <img 
                  alt={factory.nameEn} 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70"
                  referrerPolicy="no-referrer"
                  src={factory.image} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue-900/95 via-industrial-blue-900/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 text-white flex flex-col justify-end">
                  <div className="font-mono text-xs font-bold text-industrial-blue-600 tracking-widest mb-2">
                    {factory.tag}
                  </div>
                  <h4 className="font-sans font-bold text-xl sm:text-2xl text-white mb-2">
                    {language === 'vi' ? factory.nameVi : factory.nameEn}
                  </h4>
                  <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed max-w-xl group-hover:text-white transition-colors duration-300">
                    {language === 'vi' ? factory.specsVi : factory.specsEn}
                  </p>
                  <p className="text-gray-400 font-sans text-xs mt-3 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {language === 'vi' ? factory.descriptionVi : factory.descriptionEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategic Pillars Section (Tầm nhìn, Sứ mệnh, Giá trị cốt lõi) */}
      <section className="py-24 bg-industrial-blue-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-industrial-blue-600/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:items-start">
            
            {/* Left Column Controls */}
            <div className="lg:col-span-4 space-y-10">
              <div>
                <span className="font-mono text-xs font-extrabold text-industrial-blue-600 tracking-[0.2em] block mb-4 uppercase">
                  STRATEGIC PILLARS
                </span>
                <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white">
                  {language === 'vi' ? <>Định hướng <br />phát triển</> : <>Development <br />Guiding Pillars</>}
                </h2>
              </div>

              {/* Pillars list selector buttons */}
              <div className="flex flex-col gap-3">
                {STRATEGIC_PILLARS.map((tab) => {
                  const isActive = activePillarId === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActivePillarId(tab.id)}
                      className="group flex items-center justify-between p-4 rounded text-left transition-all duration-300 bg-white/5 border border-white/10 hover:bg-white/10"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full transition-all ${isActive ? 'bg-industrial-blue-600 scale-125' : 'bg-gray-600'}`} />
                        <span className={`font-mono text-xs font-semibold tracking-wider transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                          {language === 'vi' ? tab.titleVi.toUpperCase() : tab.titleEn.toUpperCase()}
                        </span>
                      </div>
                      <ChevronRight className={`h-4 w-4 text-gray-500 transition-transform ${isActive ? 'translate-x-1 text-industrial-blue-600' : ''}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column Content Panel */}
            <div className="lg:col-span-8">
              <div className="bg-white/5 border border-white/10 p-8 sm:p-12 rounded-lg backdrop-blur-sm min-h-[380px] flex flex-col justify-between">
                <div>
                  <div className="mb-6 flex items-center gap-4">
                    <div className="p-3 bg-white/10 rounded">
                      {getPillarIcon(activePillar.icon)}
                    </div>
                    <h3 className="font-sans font-bold text-2xl text-white">
                      {language === 'vi' ? activePillar.titleVi : activePillar.titleEn}
                    </h3>
                  </div>

                  <p className="text-gray-300 font-sans text-base sm:text-lg leading-relaxed mb-6">
                    {language === 'vi' ? activePillar.descriptionVi : activePillar.descriptionEn}
                  </p>

                  {/* Render Bullets if present */}
                  {(activePillar.bulletsVi || activePillar.bulletsEn) && (
                    <div className="mt-6 space-y-4">
                      {(language === 'vi' ? activePillar.bulletsVi : activePillar.bulletsEn)?.map((bullet, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <div className="mt-1 h-2 w-2 rounded-full bg-industrial-blue-600 shrink-0" />
                          <span className="text-gray-200 font-sans text-sm sm:text-base">
                            {bullet}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-400">
                  <span>Hoàng Long Strategic Blueprint // {activePillarId.toUpperCase()}</span>
                  <div className="flex gap-2">
                    <div className="h-1 w-8 bg-industrial-blue-600" />
                    <div className="h-1 w-4 bg-gray-600" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Sustainable Industrial Zones Promo section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <span className="font-mono text-xs font-bold text-industrial-blue-600 tracking-widest uppercase block">
              {language === 'vi' ? "TẦM VÓC ĐỒNG HÀNH" : "ACCOMPANYING PARTNERS"}
            </span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-industrial-blue-900">
              {language === 'vi' ? "Liên minh hạ tầng vững bền, phát triển bền bỉ" : "Robust Infrastructure Alliances, Relentless Growth"}
            </h2>
            <p className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed">
              {language === 'vi' ? (
                "Hoàng Long đồng hành lâu dài cùng doanh nghiệp đa quốc gia của Nhật Bản, Hàn Quốc, Đài Loan... Đem lại khả năng tối ưu hóa chi phí sản xuất phụ trợ lẫn logistics."
              ) : (
                "Hoang Long is a trusted, long-term ally for multi-national giants from Japan, South Korea, Taiwan... providing reliable industrial launchpads and logistics stability."
              )}
            </p>
            <div className="pt-4">
              <button 
                onClick={() => { setCurrentPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-industrial-blue-600 border-b-2 border-industrial-blue-600 pb-1"
              >
                {language === 'vi' ? "KÝ KẾT & QUY TRÌNH HỢP TÁC" : "VIEW OUTLINE OF SERVICES"}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
