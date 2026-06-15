import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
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
  ChevronRight,
  TrendingUp,
  Building2,
  Calendar,
  Layers,
  CheckCircle2,
  Minimize2,
  Forklift
} from 'lucide-react';
import { PageId, Language } from '../types';
import { METRICS, STRATEGIC_PILLARS } from '../data';

interface HomeViewProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export default function HomeView({ setCurrentPage, language }: HomeViewProps) {
  // Strategic pillar active tab logic
  const [activePillarId, setActivePillarId] = React.useState('vision');
  const activePillar = STRATEGIC_PILLARS.find(p => p.id === activePillarId) || STRATEGIC_PILLARS[0];

  // Interactive Floor Infrastructure Switcher state
  const [activeFloor, setActiveFloor] = React.useState<number>(1);

  // High-fidelity floor definitions with precise specs and distinct assets
  const floorSpecs = [
    {
      level: 1,
      nameVi: "TẦNG 1: Sàn tải trọng cực đại & Phụ trợ nặng",
      nameEn: "FLOOR 1:Heavy Duty & Automated Assembly Lines ",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=1200&auto=format&fit=crop",
      heightVi: "7.5 Mét (Thông thủy)",
      heightEn: "7.5 Meters (Clear height)",
      loadVi: "5.0 Tấn / m²",
      loadEn: "5.0 Tons / m²",
      materialsVi: "Kết cấu vách cách nhiệt bảo ôn sandwich panel EPS dày 50mm kiên cố, chống gió bão cấp 12. Sàn bê tông cốt thép gia cường sợi thép Zamil, láng mịn lớp Epoxy bóng tự phẳng kháng bụi, kháng hóa chất rò rỉ mài mòn.",
      materialsEn: "Reinforced 50mm EPS sandwich insulated partitions, engineered against Grade 12 winds. High-strength steel-fiber concrete floor sealed with high-gloss self-leveling dust-free chemical-resistant Epoxy coating.",
      capacityVi: "Đặt máy dập CNC tải trọng cực đại, cánh tay robot sải lớn, khuôn bốc dỡ xe nâng dải kệ Pallet 5 tầng.",
      capacityEn: "Designed for heavy CNC press machine rows, highbay heavy heavy shelving systems, and continuous counterweight forklift transport pathways."
    },
    {
      level: 2,
      nameVi: "TẦNG 2: Lắp ráp vi mạch & Sàn kháng tĩnh điện ESD",
      nameEn: "FLOOR 2: Precision Micro-Electronics & ESD Cleanrooms",
      image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?q=80&w=1200&auto=format&fit=crop",
      heightVi: "4.5 Mét (Thông thủy)",
      heightEn: "4.5 Meters (Clear height)",
      loadVi: "1.5 Tấn / m²",
      loadEn: "1.5 Tons / m²",
      materialsVi: "Hệ dầm sàn bê tông dự ứng lực nhịp lớn triệt tiêu tối đa rung động kỹ thuật. Sàn trải thảm nhựa Vinyl kháng tĩnh điện chuyên sâu chuẩn ESD quốc tế, trần thả panel kim loại cách hỏa, tích hợp miệng gió HEPA kháng bụi lớp sạch.",
      materialsEn: "Pre-stressed high-span concrete floor grids mitigating mechanical micro-vibrations. Sealed ESD electrostatic discharge vinyl sheet floors, non-combustible suspended panel ceiling with HEPA filtered terminal air supply units.",
      capacityVi: "Lắp ráp tinh anh mạch bán dẫn, linh kiện OEM/ODM siêu nhỏ, đóng gói mạch IC cao tần.",
      capacityEn: "Optimized for microscopic semiconductor assembly lines, OEM/ODM micro-electronics testing, and high-tech cleanroom SMT machine tracks."
    },
    {
      level: 3,
      nameVi: "TẦNG 3: Đóng gói hoàn thiện & Văn phòng hành hành chính",
      nameEn: "FLOOR 3: Finishing Stage, Lightweight Warehousing & HQ Offices",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
      heightVi: "4.0 Mét",
      heightEn: "4.0 Meters",
      loadVi: "1.0 Tấn / m²",
      loadEn: "1.0 Ton / m²",
      materialsVi: "Bọc kính cường lực hộp kính Low-E phản nhiệt phản quang 2 lớp cao cấp cách âm vẹn toàn. Hệ thống điều hòa Chiller đồng bộ, vì kèo thép nhẹ cường độ cao lợp tôn Olympic lạnh sấy cách nhiệt 3 lớp chống rò thấm dột.",
      materialsEn: "Acoustic control using dual-layer heat-reflective Low-E tempered glass walls surrounding corporate corridors. Synchronized high-efficiency Chiller heating ventilation, lightweight high-tensile trusses, 3-layer leak-proof roofs.",
      capacityVi: "Đóng hộp xuất xưởng thành phẩm, kiểm định QC cảm quan cuối cùng, bộ phận hành chính hỗ trợ pháp lý đầu tư.",
      capacityEn: "Final packaging stages, sensory quality control testing, and executive offices providing workspace for administrative staff."
    }
  ];

  // Realistic nearby Industrial Parks (KCN) for Logistic Location section
  const nearbyIndustrialParks = [
    {
      nameVi: "KCN Thăng Long II (TLIP 2)",
      nameEn: "Thang Long II Industrial Park (TLIP 2)",
      distance: "12 km",
      image: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?q=80&w=1200&auto=format&fit=crop",
      descVi: "Tâm điểm quy tụ các tập đoàn điện tử hàng đầu Nhật Bản. Liên kết chuỗi cung cứng cơ khí phụ trợ CNC cự ly siêu gần.",
      descEn: "Major high-tech zone home to premium Japanese conglomerates. Provides massive direct auxiliary mechanical markets."
    },
    {
      nameVi: "KCN Yên Mỹ",
      nameEn: "Yen My Industrial Park",
      distance: "9 km",
      image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=1200&auto=format&fit=crop",
      descVi: "Khu công nghiệp kiểu mẫu hiện đại bậc nhất Hưng Yên, tốc độ san lấp quỹ đất và kết cấu cơ sở hạ tầng cực nhanh.",
      descEn: "One of the most modern model hubs in Hung Yen, with robust ready infrastructure and premier green landscapes."
    },
    {
      nameVi: "KCN Phố Nối A",
      nameEn: "Pho Noi A Industrial Zone",
      distance: "16 km",
      image: "https://kland.vn/upload/industrypark/img_phonia.jpg",
      descVi: "Xương sống công nghiệp nặng đa ngành dọc Quốc lộ 5 cũ, dồi dào nguyên vật liệu dập tôn bọc thép chế tạo dồi dào.",
      descEn: "Industrial heart of steel fabrication, raw metals, and high-tonnage heavy manufacturing along National Route 5."
    }
  ];

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'Eye': return <Eye className="h-8 w-8 text-brand-red" />;
      case 'Rocket': return <Rocket className="h-8 w-8 text-brand-red" />;
      case 'Star': return <Star className="h-8 w-8 text-brand-red" />;
      default: return <Award className="h-8 w-8 text-brand-red" />;
    }
  };

  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert': return <ShieldCheck className="h-10 w-10 text-brand-red" />;
      case 'Compass': return <Compass className="h-10 w-10 text-brand-red" />;
      case 'Users': return <Users className="h-10 w-10 text-brand-red" />;
      default: return <Award className="h-10 w-10 text-brand-red" />;
    }
  };

  return (
    <div className="overflow-x-hidden bg-[#FDFCFA]">
      
      {/* Immersive Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-industrial-blue-900">
        {/* Background image & overlays */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="Hoang Long Industrial Factory" 
            className="w-full h-full object-cover opacity-45 scale-100 transition-all duration-1000"
            referrerPolicy="no-referrer"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDFVsCGIylxsbyZ1pzMprhl2Bdal4nMW_6pRM0wazgsLkc8Zsw8_MExrZJDNGhvOqd0M16U8rIyIzRn_zW61fP7AVZsBnzr2icMgdpGF0OO4BEq5y3-72rDM4tvXRQizBCNd2gQwmKRwZRQmhTLI3AsxjxNw1ufZfELdAs2BQJzDYvoW1g2bboOLfD3FhlLFgtQ8Uj5V9lqt6OZsQ9ucrbW94SbJbAfPFCGxY3Ql5qKcV_6P2jRCdvTtxwe5iOccOBU3aK3XuUxVDA" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-industrial-blue-900/90 via-industrial-blue-900/65 to-industrial-blue-900/95" />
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
              <div className="h-[2px] w-8 bg-brand-red" />
              <span className="font-mono text-xs sm:text-sm font-bold text-brand-gold tracking-widest uppercase">
               CÔNG TY CỔ PHẦN ĐẦU TƯ VÀ SẢN XUẤT
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight tracking-tight"
            >
              {language === 'vi' ? (
                 <>Hoàng Long - Đối tác chiến lược, đồng hành cùng thịnh vượng</>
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
                "Tiên phong trong lĩnh vực sản xuất đầu tư hạ tầng kho xưởng công nghiệp tiêu chuẩn cao vùng Kinh tế trọng điểm Bắc Bộ."
              ) : (
                "Leading modern industrial property development and precision manufacturing within the Red River strategic zone."
              )}
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button 
                onClick={() => { setCurrentPage('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-brand-red hover:bg-brand-red-hover text-white px-8 py-4 font-sans font-semibold rounded transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-brand-red/20"
              >
                {language === 'vi' ? "KHÁM PHÁ DỰ ÁN" : "EXPLORE PROJECTS"}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => { setCurrentPage('pricing'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="border border-white/60 hover:border-white text-white hover:bg-white/10 px-8 py-4 font-sans font-semibold rounded transition-all duration-300"
              >
                {language === 'vi' ? "BÁO GIÁ MINH BẠCH" : "TRANSPARENT QUOTATIONS"}
              </button>
            </motion.div>
          </div>
        </div>

        {/* Floating Quick Key Indicators for B2B Integrity */}
        <div className="absolute bottom-10 right-8 lg:right-16 z-20 hidden lg:block">
          <div className="flex gap-12 text-white border-l border-brand-red pl-8">
            <div>
              <div className="font-sans font-extrabold text-3xl text-white"></div>
              <div className="font-mono text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
                {language === 'vi' ? "" : ""}
              </div>
            </div>
            <div>
              <div className="font-sans font-extrabold text-3xl text-white"></div>
              <div className="font-mono text-[10px] text-gray-400 mt-1 uppercase tracking-wider">
                {language === 'vi' ? "" : ""}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Strategic Location Details Section: With Real Nearby Zonal Photos */}
      <section className="py-24 bg-white border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Texts & Logistics description panel */}
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs font-bold text-brand-red tracking-widest uppercase block">
                {language === 'vi' ? "VỊ TRÍ CHIẾN LƯỢC" : "STRATEGIC LOCATION FOOTPRINT"}
              </span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl text-gray-900 leading-tight">
                {language === 'vi' ? "Tối ưu hóa chi phí Logistics & Thời gian vận chuyển" : "Maximize Transit Speed, Slash Logistics Overhead"}
              </h2>
              <div className="flex gap-1.5">
                <div className="w-12 h-[3.5px] bg-brand-red rounded-full" />
                <div className="w-4 h-[3.5px] bg-brand-gold rounded-full" />
              </div>
              
              <p className="font-sans text-sm sm:text-base text-gray-650 leading-relaxed">
                {language === 'vi' ? (
                  "Ở hữu vị trí đắc địa trên trục đại lộ Kim Động – Hưng Yên, tổ hợp kho Hoàng Long là mắt xích trung chuyển chiến lược của hành lang kinh tế Hà Nội – Hải Phòng. Kết nối trực tiếp với mạng lưới giao thông huyết mạch, chúng tôi rút ngắn thời gian vận chuyển, hạn chế tối đa tổn thất trong lưu thông nguyên vật liệu và tối ưu hiệu suất logistics cho doanh nghiệp."
                ) : (
                  "Perfectly anchored in Kim Dong, Hung Yen, Hoang Long serves as a critical link across the Hanoi-Haiphong gateway. We empower clients to optimize raw material distribution loops and dispatch final output with zero transit wastage."
                )}
              </p>

              {/* Express transit specs */}
              <div className="grid grid-cols-2 gap-4 bg-gray-50 p-5 rounded-lg border border-gray-200">
                <div>
                  <span className="font-mono text-[10px] font-bold text-brand-gold block">CAO TỐC 5B / QL 39A</span>
                  <span className="font-sans font-extrabold text-base text-slate-800">Kết Nối Trực Tiếp</span>
                  <span className="text-xs text-gray-500 block mt-0.5">{language === 'vi' ? "Không kẹt xe tải trọng" : "Heavy tonnage permitted"}</span>
                </div>
                <div>
                  <span className="font-mono text-[10px] font-bold text-brand-gold block">CẢNG HẢI PHÒNG</span>
                  <span className="font-sans font-extrabold text-base text-slate-800">Chỉ 75 Phút Xe Tải</span>
                  <span className="text-xs text-gray-500 block mt-0.5">{language === 'vi' ? "Thông quan container" : "Express customs link"}</span>
                </div>
              </div>
            </div>

            {/* Right Large image focus */}
            <div className="lg:col-span-7 relative">
              <div className="absolute -inset-4 border border-brand-gold/25 rounded-lg -z-10 bg-gray-50" />
              <img 
                alt="Strategic location overview of regional map highways" 
                className="w-full h-[400px] object-cover rounded shadow-xl hover:scale-[1.01] transition-transform duration-500"
                referrerPolicy="no-referrer"
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop" 
              />
            </div>
          </div>

          {/* Core sub-requirement: 研究 xem gần kho có những địa điểm nổi bật như KCN (thay bằng ảnh thật) */}
          <div className="mt-20 space-y-6">
            <h3 className="font-sans font-bold text-xl text-gray-900 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-brand-red" />
              {language === 'vi' ? "Liên Kết Vùng: Các Cụm KCN Nổi Bật Lân Cận" : "Regional Synergy: Surrounding Major Industrial Hubs"}
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 leading-relaxed max-w-3xl">
              {language === 'vi' ? (
                "Xung quanh bán kính 15km từ cơ sở Hoàng Long là các trung tâm sản xuất vĩ mô sầm uất bậc nhất phía Bắc, hỗ trợ đắc lực việc giao kết linh kiện cơ khí chính xác và nguồn nhân quản dồi dào."
              ) : (
                "Within a 15km radius of our location lies the most prominent manufacturing clusters of the Northern economic shield, offering immense supply synergy for finished goods."
              )}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
              {nearbyIndustrialParks.map((kcn, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="h-44 overflow-hidden relative">
                    <img 
                      src={kcn.image} 
                      alt={language === 'vi' ? kcn.nameVi : kcn.nameEn} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-brand-red text-white text-[10px] font-mono font-bold px-2 py-1 rounded">
                      Cự ly: {kcn.distance}
                    </div>
                  </div>
                  <div className="p-5 space-y-2">
                    <h4 className="font-sans font-bold text-base text-gray-900 border-b border-gray-100 pb-1.5">
                      {language === 'vi' ? kcn.nameVi : kcn.nameEn}
                    </h4>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      {language === 'vi' ? kcn.descVi : kcn.descEn}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Key Metrics / Value Propositions Section */}
      <section className="py-20 bg-gray-50 border-y border-gray-120">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {METRICS.map((metric, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded border border-gray-200/80 hover:shadow-md hover:border-brand-red/30 transition-all duration-300"
              >
                <div className="mb-6 inline-flex p-3 bg-gray-50 rounded">
                  {getMetricIcon(metric.icon)}
                </div>
                <div className="font-mono text-xs font-bold text-brand-red tracking-wider mb-2">
                  {metric.value}
                </div>
                <h3 className="font-sans font-bold text-xl text-gray-900 mb-3">
                  {language === 'vi' ? metric.titleVi : metric.titleEn}
                </h3>
                <p className="font-sans text-sm text-gray-650 leading-relaxed">
                  {language === 'vi' ? metric.descriptionVi : metric.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Cơ sở hạ tầng sản xuất: INTERACTIVE SWITCHABLE FLOORS & EXACT SPECS / MATERIALS */}
      <section className="py-24 bg-white border-b border-gray-120">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <span className="font-mono text-xs font-bold text-brand-red tracking-widest uppercase">
              {language === 'vi' ? "CƠ SỞ HẠ TẦNG HIỆN ĐẠI" : "MODERN MANUFACTURING INFRASTRUCTURE"}
            </span>
            <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 mt-2">
              {language === 'vi' ? "Chi Tiết Thiết Kế Từng Tầng Nhà Xưởng" : "Floor-by-Floor Engineering Standards"}
            </h2>
            <div className="flex gap-1.5 justify-center mt-3">
              <div className="w-12 h-[3.5px] bg-brand-red rounded-full" />
              <div className="w-4 h-[3.5px] bg-brand-gold rounded-full" />
            </div>
            <p className="text-xs sm:text-sm text-gray-500 max-w-2xl mx-auto mt-4 leading-relaxed">
              {language === 'vi' ? (
                "Nhà xưởng phức hợp Hoàng Long được đúc kết từ thép chịu lực hạng nặng Zamil nhập khẩu, tường cách âm chống lan truyền hỏa hoạn và sàn mài Epoxy phẳng phiu kháng va mài mòn."
              ) : (
                "We operate custom architectural pre-engineered structures integrating fire safety standard dividers and smooth self-leveling floors."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left selector menu column */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              <span className="font-mono text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
                {language === 'vi' ? "Chọn xem sơ đồ tầng:" : "SELECT WORKSPACE FLOOR:"}
              </span>
              
              {floorSpecs.map((spec) => {
                const isActive = activeFloor === spec.level;
                return (
                  <button
                    key={spec.level}
                    onClick={() => setActiveFloor(spec.level)}
                    className={`p-5 rounded-lg border text-left flex items-center justify-between transition-all ${
                      isActive 
                        ? 'bg-industrial-blue-900 border-brand-red text-white shadow-md shadow-brand-red/10' 
                        : 'bg-gray-50/50 border-gray-200 text-gray-900 hover:bg-gray-100/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                        isActive ? 'bg-brand-red text-white' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {spec.level}
                      </div>
                      <div>
                        <span className="text-xs font-bold block">
                          {language === 'vi' ? `Tầng ${spec.level}` : `Floor ${spec.level}`}
                        </span>
                        <span className={`text-[10px] font-mono block ${isActive ? 'text-brand-gold' : 'text-gray-400'}`}>
                          {spec.level === 1 ? "Công suất lớn" : spec.level === 2 ? "Hệ thống/Thiết bị chống tĩnh điện độ chính xác cao" : "Hoàn thiện cao cấp"}
                        </span>
                      </div>
                    </div>
                    <ChevronRight className={`h-4 w-4 transition-transform ${isActive ? 'text-brand-gold translate-x-1' : 'text-gray-400'}`} />
                  </button>
                );
              })}
            </div>

            {/* Right detailed switcher display panel with custom animation */}
            <div className="lg:col-span-8 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden p-6 sm:p-8 shadow-sm min-h-[460px]">
              <AnimatePresence mode="wait">
                {floorSpecs.map((spec) => {
                  if (spec.level !== activeFloor) return null;
                  return (
                    <motion.div
                      key={spec.level}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-6"
                    >
                      {/* Image header placeholder with accurate details */}
                      <div className="h-56 sm:h-64 w-full overflow-hidden rounded-lg shadow-sm relative">
                        <img 
                          src={spec.image} 
                          alt={language === 'vi' ? spec.nameVi : spec.nameEn} 
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent flex items-end p-4">
                          <span className="text-white text-xs font-mono font-bold uppercase tracking-wider bg-brand-red px-3 py-1 rounded">
                            {language === 'vi' ? `Thực tế Tầng ${spec.level}` : `Actual Floor ${spec.level} View`}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-gray-900 leading-tight">
                          {language === 'vi' ? spec.nameVi : spec.nameEn}
                        </h3>
                        <div className="h-0.5 w-16 bg-brand-gold" />
                      </div>

                      {/* Explicit technical specifications block requested */}
                      <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                        <div className="bg-white p-3 rounded border border-gray-150 space-y-1">
                          <span className="text-gray-450 block uppercase text-[10px]">{language === 'vi' ? "CHIỀU CAO THÔNG THỦY:" : "CLEAR HEIGHT CAPACITY:"}</span>
                          <span className="font-sans font-extrabold text-gray-900 text-sm">{language === 'vi' ? spec.heightVi : spec.heightEn}</span>
                        </div>
                        <div className="bg-white p-3 rounded border border-gray-150 space-y-1">
                          <span className="text-gray-450 block uppercase text-[10px]">{language === 'vi' ? "TẢI TRỌNG THIẾT KẾ SÀN:" : "FLOOR LOAD RATING:"}</span>
                          <span className="font-sans font-extrabold text-brand-red text-sm">{language === 'vi' ? spec.loadVi : spec.loadEn}</span>
                        </div>
                      </div>

                      <div className="space-y-3 font-sans text-sm text-gray-650">
                        <div>
                          <strong className="text-gray-950 block text-[11px] font-mono uppercase text-brand-gold tracking-wider mb-1">
                            {language === 'vi' ? "CHẤT LIỆU CẤU THÀNH & KẾT CẤU KHO:" : "STRUCTURAL WORK & FABRICATION:"}
                          </strong>
                          <p className="leading-relaxed text-xs sm:text-sm">
                            {language === 'vi' ? spec.materialsVi : spec.materialsEn}
                          </p>
                        </div>

                        <div className="pt-2">
                          <strong className="text-gray-950 block text-[11px] font-mono uppercase text-brand-red tracking-wider mb-1">
                            {language === 'vi' ? "KÔNG CHỨNG VẬN HÀNH & DIỆN TÍCH PHÙ HỢP:" : "OPERATIONAL CAPABILITIES & USE CASE:"}
                          </strong>
                          <p className="leading-relaxed text-xs sm:text-sm">
                            {language === 'vi' ? spec.capacityVi : spec.capacityEn}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>

      {/* Strategic Pillars Section (Tầm nhìn, Sứ mệnh, Giá trị cốt lõi) */}
      <section className="py-24 bg-industrial-blue-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/10 blur-[120px] rounded-full -mr-48 -mt-48" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:items-start">
            
            {/* Left Column Controls */}
            <div className="lg:col-span-4 space-y-10">
              <div>
                <span className="font-mono text-xs font-extrabold text-brand-gold tracking-[0.2em] block mb-4 uppercase">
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
                        <div className={`w-2 h-2 rounded-full transition-all ${isActive ? 'bg-brand-red scale-125' : 'bg-gray-600'}`} />
                        <span className={`font-mono text-xs font-semibold tracking-wider transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                          {language === 'vi' ? tab.titleVi.toUpperCase() : tab.titleEn.toUpperCase()}
                        </span>
                      </div>
                      <ChevronRight className={`h-4 w-4 text-gray-500 transition-transform ${isActive ? 'translate-x-1 text-brand-red' : ''}`} />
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
                          <div className="mt-1 h-2 w-2 rounded-full bg-brand-red shrink-0" />
                          <span className="text-gray-200 font-sans text-sm sm:text-base">
                            {bullet}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-12 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-400">
                  <span> Định hướng chiến lược Hoàng Long</span>
                  <div className="flex gap-2">
                    <div className="h-1 w-8 bg-brand-red" />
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
            <span className="font-mono text-xs font-bold text-brand-red tracking-widest uppercase block">
              {language === 'vi' ? "TẦM VÓC ĐỒNG HÀNH" : "ACCOMPANYING PARTNERS"}
            </span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-gray-900">
              {language === 'vi' ? "Liên minh hạ tầng vững bền, phát triển bền bỉ" : "Robust Infrastructure Alliances, Relentless Growth"}
            </h2>
            <p className="text-gray-650 font-sans text-sm sm:text-base leading-relaxed">
              {language === 'vi' ? (
                "Hoàng Long đồng hành lâu dài cùng doanh nghiệp chế tạo và đầu tư đa quốc gia... Đem lại khả năng tối ưu hóa chi phí sản xuất phụ trợ lẫn logistics."
              ) : (
                "Hoang Long is a trusted, long-term ally for manufacturing giants and logistics investors, providing top-tier launchpads with structural integrity."
              )}
            </p>
            <div className="pt-4 animate-pulse">
              <button 
                onClick={() => { setCurrentPage('projects'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="inline-flex items-center gap-2 font-mono text-xs font-bold tracking-wider text-brand-red border-b-2 border-brand-red pb-1"
              >
                {language === 'vi' ? "XEM CHI TIẾT DỰ ÁN & VẬN HÀNH" : "VIEW DETAILED PROJECTS & SYSTEM DESIGN"}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
