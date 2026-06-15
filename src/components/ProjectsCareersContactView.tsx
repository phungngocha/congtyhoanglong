import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  Flame, 
  Layers, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  CheckCircle, 
  Send,
  Building,
  Activity,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Language, InquiryFormData } from '../types';

interface ProjectsCareersContactViewProps {
  language: Language;
}

export default function ProjectsCareersContactView({ language }: ProjectsCareersContactViewProps) {
  // Inquiry Form state
  const [inquiryData, setInquiryData] = React.useState<InquiryFormData>({
    fullName: '',
    phoneNumber: '',
    email: '',
    content: ''
  });
  const [inquiryStatus, setInquiryStatus] = React.useState<'idle' | 'loading' | 'success'>('idle');

  // Newsletter state
  const [newsEmail, setNewsEmail] = React.useState('');
  const [newsSuccess, setNewsSuccess] = React.useState(false);

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInquiryData(prev => ({ ...prev, [name]: value }));
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryData.fullName || !inquiryData.email || !inquiryData.content) {
      alert(language === 'vi' ? "Vui lòng nhập đầy đủ các trường bắt buộc (*)" : "Please fill out all mandatory fields (*)");
      return;
    }

    setInquiryStatus('loading');
    setTimeout(() => {
      setInquiryStatus('success');
      setTimeout(() => {
        setInquiryStatus('idle');
        setInquiryData({ fullName: '', phoneNumber: '', email: '', content: '' });
      }, 5000);
    }, 1800);
  };

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setNewsSuccess(true);
    setTimeout(() => {
      setNewsSuccess(false);
      setNewsEmail('');
    }, 4500);
  };

  // Three Core Project Pillars with explicit visual rows containing photos and specifications
  const projectShowcases = [
    {
      id: "warehousing",
      titleVi: "Hệ thống kho tiêu chuẩn tại Hưng Yên",
      titleEn: "Standard Warehousing Systems in Hung Yen",
      tagVi: "HẠ TẦNG KHO BÀI",
      tagEn: "WAREHOUSE FOOTPRINT",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
      descVi: "Xây dựng nhà xưởng tiền chế khẩu độ lớn, xà gồ kiên cố, thảm bê tông cốt thép chịu tải rải mịn Epoxy kháng bụi bẩn, tạo môi trường trung chuyển hàng hóa quy mô công nghiệp tối ưu.",
      descEn: "Engineered with spacious pre-built steel layout, optimized wide bays, and fiber-reinforced concrete sealed with dust-resistant Epoxy finishes for modern distribution mechanics.",
      icon: <Layers className="h-6 w-6 text-brand-red" />
    },
    {
      id: "security",
      titleVi: "Giám sát & Bảo vệ toàn diện 24/7",
      titleEn: "Comprehensive 24/7 Security Supervision",
      tagVi: "AN NINH AN TOÀN",
      tagEn: "MONITORING & CONTROL",
      image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1200&auto=format&fit=crop",
      descVi: "Môi trường bảo vệ thắt chặt an ninh bằng đội ngũ vệ sĩ cơ động tuần tra liên tục (bảo mật/che mặt), song hành với trạm điều khiển camera giám sát hồng ngoại ban đêm thông minh.",
      descEn: "Strict asset protection backed by around-the-clock patrol units (confidential/masked staff) supported by network command stations and smart night-vision CCTV streams. ",
      icon: <ShieldCheck className="h-6 w-6 text-brand-gold" />
    },
    {
      id: "pccc",
      titleVi: "Hệ thống PCCC hiện đại, Sprinkler tự động",
      titleEn: "Modern Firefighting with Automatic Sprinklers",
      tagVi: "TIÊU CHUẨN KỸ THUẬT",
      tagEn: "SAFETY COMPLIANCE",
      image: "/img/pccc2.jpg",
      descVi: "Vận hành hệ thống phòng cháy chữa cháy chuẩn mực quốc tế: Đầu chữa cháy Sprinkler tự động cảm ứng nhiệt độ, vách ngăn chống cháy lan chịu nhiệt và họng nước áp suất cao liên tục.",
      descEn: "Operating robust global-standard fire fighting networks: quick-response ceiling sprinkler nozzles, high-integrity thermal insulation layers, and reliable water reserve pumps.",
      icon: <Flame className="h-6 w-6 text-brand-red" />
    }
  ];

  // Slideshow banner definitions with 4 distinct images and bilingual text overlay
  const bannerSlides = [
    {
      image: "/img/PC 5.jpg",
      titleVi: "Hoàng Long - Vững bước tương lai",
      titleEn: "Hoang Long - Stepping Firmly Into The Future",
      descVi: "Hình ảnh toàn cảnh hệ thống nhà xưởng khang trang, hiện đại với sắc cam vàng nổi bật",
      descEn: "Panoramic view of our spacious, state-of-the-art factory complexes with modern orange and yellow accents."
    },
    {
      image: "/img/PC 3.jpg",
      titleVi: "Nhà xưởng A - Hoàng Long",
      titleEn: "Factory A - Hoang Long",
      descVi: "Nhà xưởng A - Hoàng Long! Với diện tích 5760m2 , Nhà xưởng A được thiết kế thông minh với cấu trúc 2 tầng tối ưu. Đây sẽ là nơi bố trí các dây chuyền sản xuất hiện đại, kết hợp văn phòng điều hành tiện nghi. Vị trí ngay sát trục đường nội bộ và cổng chính giúp việc luân chuyển hàng hóa, đón tiếp đối tác trở nên thuận tiện hơn bao giờ hết",
      descEn: "Hoang Long Factory A, covering 5,760 sqm, boasts an efficient dual-floor layout perfect for advanced production lines and sleek administrative offices. Positioned immediately adjacent to the primary service road and main entrance for maximum logistical efficiency."
    },
    {
      image: "/img/PC 6.jpg",
      titleVi: "Nhà xưởng B - Hoàng Long",
      titleEn: "Factory B - Hoang Long",
      descVi: "Nhà xưởng B- Hoàng Long! Với diện tích 8640m2, Nhà xưởng B Không chỉ có diện mạo bắt mắt với sắc cam năng động, khối xưởng 3 tầng này chính là \"trái tim\" vận hành với công suất tối ưu. Thiết kế thông minh phân tách rõ rệt các khu vực: lối vào cho nhân viên, bãi hạ tải riêng cho xe container, cùng hệ thống mảng xanh bao quanh mang lại không gian làm việc cực kỳ chuyên nghiệp và tràn đầy năng lượng",
      descEn: "Hoang Long Factory B, featuring 8,640 sqm, is a dynamic orange-accented 3-floor facility built as the heartbeat of modern logistics. Designed with clear separation between personnel paths, specialized heavy loading bays, and rich natural micro-climates."
    },
    {
      image: "/img/PC 1.jpg",
      titleVi: "Hệ thống hầm nước chữa cháy ngầm - Hoàng Long",
      titleEn: "Underground Fire Water Reservoir - Hoang Long",
      descVi: "Hệ thống hầm nước ngầm Hoàng Long! Với thể tích trữ nước cực lớn đạt 1200m3 (mét khối), hệ thống bể chứa ngầm chất lượng cao được thiết kế đúc kiên cố bằng bê tông mác cao chống thấm mác B300 dày tăng cường phụ gia. Đây là nguồn dự phòng dồi dào áp suất liên tục kết nối trạm bơm dập tắt rủi ro hỏa hoạn khẩn cấp.",
      descEn: "Underground Fire Water Reservoir - Hoang Long features a massive 1,200 cubic meters capacity built from highly reinforced monolithic B300 waterproof concrete. Connected to automated high-tonnage firefighting booster pumps, it ensures uninterrupted safety pressure loops."
    }
  ];

  const [currentSlide, setCurrentSlide] = React.useState(0);

  // Automatic transition every 2 seconds (2000ms)
  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % bannerSlides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pt-20 bg-[#FDFCFA] overflow-x-hidden">
      
      {/* 4-Image Auto-play Slideshow Banner (2-Second Loop) */}
     <section className="relative h-[350px] sm:h-[500px] md:h-[650px] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          {bannerSlides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={index}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <img
                  src={slide.image}
                  alt={language === 'vi' ? slide.titleVi : slide.titleEn}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {/* Gradient shade overlays to increase readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue-900 via-industrial-blue-900/40 to-transparent" />
                <div className="absolute inset-0 bg-black/35" />
                
                {/* Slided text overlay strictly placed on top */}
                <div className="absolute inset-0 flex items-center justify-start bg-gradient-to-r from-industrial-blue-950/70 via-transparent to-transparent">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-2xl text-left space-y-2 sm:space-y-4">
                      {/* Sub-label banner badge */}
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-xs font-bold text-brand-gold bg-brand-red/10 border border-brand-red/20 px-2 sm:px-3 py-1 rounded">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-red animate-pulse" />
                        {language === 'vi' ? "TỔ HỢP THỰC TẾ" : "ACTIVE REAL SITES"}
                      </span>
                      {/* Bold display title */}
                      <h2 className="font-sans font-black text-xl sm:text-3xl md:text-5xl text-white tracking-tight drop-shadow-md">
                        {language === 'vi' ? slide.titleVi : slide.titleEn}
                      </h2>
                      {/* Brief tagline description */}
                      <p className="font-sans text-xs sm:text-sm md:text-base text-gray-200 line-clamp-none max-w-xl font-light leading-relaxed">
                        {language === 'vi' ? slide.descVi : slide.descEn}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Indicator Indicator dots & progress triggers */}
        <div className="absolute bottom-5 left-0 right-0 z-10 flex justify-center items-center gap-2.5">
          {bannerSlides.map((_, index) => {
            const isActive = index === currentSlide;
            return (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`group relative h-2 rounded-full cursor-pointer transition-all duration-300 ${
                  isActive ? 'w-8 bg-brand-red' : 'w-2 bg-white/45 hover:bg-white/85'
                }`}
                title={`Slide ${index + 1}`}
              >
                {/* Little inner bar filler if active */}
                {isActive && (
                  <span className="absolute inset-0 rounded-full h-full bg-brand-gold animate-[shimmer_2s_infinite] origin-left" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Page Title Hero Banner */}
      <section className="bg-industrial-blue-900 text-white py-16 sm:py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-red/10 blur-[130px] rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-brand-gold/10 blur-[110px] rounded-full -ml-16 -mb-16" />
        
        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
         
          <h1 className="font-sans font-black text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
            {language === 'vi' ? "Dự Án Hạ Tầng" : "Explore Industrial Infrastructure"}
          </h1>
          <p className="font-sans text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
            {language === 'vi' ? (
              "Chiêm ngưỡng các tổ hợp nhà xưởng chất lượng cao, quy chuẩn đồng bộ, bảo vệ nghiêm ngặt tối ưu hóa hoàn toàn cho quá trình sản xuất quốc tế."
            ) : (
              "Review our high-integrity logistics, standard-built warehouse complexes fully optimized for multi-national supply chain setups."
            )}
          </p>
        </div>
      </section>

      {/* 1. Khám phá dự án: Showcase Columns with image each */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-20">
          {projectShowcases.map((project, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={project.id}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Image panel with Gold frame effect */}
                <div className="w-full lg:w-1/2 relative group">
                  <div className="aspect-[16/10] bg-gray-100 overflow-hidden rounded-xl shadow-lg border border-gray-200">
                    <img 
                      alt={language === 'vi' ? project.titleVi : project.titleEn} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                      src={project.image} 
                    />
                  </div>
                  {/* brand border decoration accent */}
                  <div className={`absolute -bottom-3 -right-3 w-20 h-20 border-r-4 border-b-4 border-brand-gold rounded-br-lg hidden sm:block -z-10 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform`} />
                </div>

                {/* Info Text panel */}
                <div className="w-full lg:w-1/2 space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="p-2 bg-brand-red/5 text-brand-red rounded-lg">
                      {project.icon}
                    </span>
                    <span className="font-mono text-xs font-black tracking-widest text-brand-red uppercase">
                      {language === 'vi' ? project.tagVi : project.tagEn}
                    </span>
                  </div>

                  <h2 className="font-sans font-bold text-2xl sm:text-3xl text-gray-900 tracking-tight leading-tight">
                    {language === 'vi' ? project.titleVi : project.titleEn}
                  </h2>
                  <div className="w-12 h-[3px] bg-brand-gold rounded" />

                  <p className="font-sans text-gray-650 text-sm sm:text-base leading-relaxed">
                    {language === 'vi' ? project.descVi : project.descEn}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono font-bold text-gray-500">
                    <div className="bg-gray-100 px-3 py-1.5 rounded flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-red" />
                      <span>{language === 'vi' ? "Tiêu chuẩn quốc tế" : "Global Standards"}</span>
                    </div>
                    <div className="bg-gray-100 px-3 py-1.5 rounded flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-brand-gold" />
                      <span>{language === 'vi' ? "Thẩm duyệt chính xác" : "Verified Quality"}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Project Updates Newsletter subscription box */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-gray-150">
        <div className="bg-gray-50 border border-gray-200 p-8 sm:p-12 rounded-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="z-10 text-center md:text-left space-y-2">
            <h3 className="font-sans font-black text-xl text-gray-900 flex items-center gap-2 justify-center md:justify-start">
              <Sparkles className="h-5 w-5 text-brand-gold" />
              {language === 'vi' ? "Nhận thông tin mở rộng quỹ đất mới" : "Receive Expansion Planning Updates"}
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-md leading-relaxed">
              {language === 'vi' ? "Đăng ký nhận thông tin quy hoạch dự án mới của Hoàng Long tại Hưng Yên ngay khi công bố." : "Join our corporate list. Get the earliest blueprint announcements in Pho Noi & Kim Dong directly."}
            </p>
          </div>

          <form onSubmit={handleNewsSubmit} className="z-10 w-full md:w-auto flex flex-col sm:flex-row gap-3 shrink-0">
            <input 
              required
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              className="border border-gray-300 bg-white px-5 py-3 text-xs focus:border-brand-red outline-none w-full sm:w-64 rounded placeholder:text-gray-400 font-sans" 
              placeholder={language === 'vi' ? "Email công ty của bạn" : "Your corporate email"} 
              type="email" 
            />
            <button 
              type="submit" 
              disabled={newsSuccess}
              className="bg-brand-red hover:bg-brand-red-hover text-white text-xs py-3 px-6 font-bold rounded transition-colors whitespace-nowrap shadow-md shadow-brand-red/10"
            >
              {newsSuccess ? (language === 'vi' ? "Đã Đăng Ký ✓" : "Subscribed ✓") : (language === 'vi' ? "Đăng Ký Bản Tin" : "Subscribe Updates")}
            </button>
          </form>
        </div>
      </section>

      {/* Interactive Contact & Location maps section (removed careers) */}
      <section id="contact-form-section" className="border-t border-gray-200 bg-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left side: Authentic Interactive Satellite Map Frame & operational schedule */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-white border border-gray-200 p-8 rounded shadow-sm space-y-6">
                
                {/* Headquarters detailed block */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-gray-50 rounded border border-gray-100 text-brand-red shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-sans font-bold text-xl text-gray-900">
                      {language === 'vi' ? "Địa điểm & Trụ sở" : "Location & Headquarters"}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-sans">
                      {language === 'vi' ? (
                        "Lô số CN04 - ô 19, cụm công nghiệp Phạm Ngũ Lão - Nghĩa Dân, xã Nghĩa Dân, huyện Kim Động, tỉnh Hưng Yên, Việt Nam."
                      ) : (
                        "Lot CN04 - Plot 19, Pham Ngu Lao - Nghia Dan Industrial Zone, Kim Dong District, Hung Yen Province, Vietnam."
                      )}
                    </p>
                  </div>
                </div>

                {/* REAL SATELLITE MAP: Fulfilling coordinates map requirement */}
                <div className="w-full aspect-video border border-gray-200 rounded overflow-hidden shadow-sm relative">
                  <iframe 
                    title="Hoang Long Real Estate Interactive Map Coordinates"
                    src="https://maps.google.com/maps?q=C%E1%BB%A5m%20c%C3%B4ng%20nghi%E1%BB%87p%20Ph%E1%BA%A1m%20Ng%C5%A9%20L%C3%A3o%20-%20Ngh%C4%A9a%20D%C3%A2n%2C%20Kim%20%C4%90%E1%BB%99ng%2C%20H%C9%B0ng%20Y%C3%AAn&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0"
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Communication pipelines */}
                <div className="space-y-3.5 pt-2 font-sans text-xs sm:text-sm text-gray-700">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-brand-red shrink-0" />
                    <span className="font-mono">contact@hoanglongjsc.com.vn</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-brand-red shrink-0" />
                    <span className="font-mono">+84 (0) 913 519 831</span>
                  </div>
                </div>

              </div>

              {/* Working Hours / operational schedule widget */}
              <div className="bg-industrial-blue-900 rounded-xl p-8 text-white space-y-5">
                <h4 className="font-sans font-bold text-lg flex items-center gap-2 border-b border-white/10 pb-3">
                  <Clock className="h-5 w-5 text-brand-gold" />
                  {language === 'vi' ? "Lịch và giờ làm việc" : "Operational Hours"}
                </h4>
                <div className="space-y-3.5 font-mono text-xs sm:text-sm text-gray-350">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span>{language === 'vi' ? "Thứ Hai - Thứ Sáu" : "Monday - Friday"}</span>
                    <span className="text-brand-red font-bold">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span>{language === 'vi' ? "Thứ Bảy" : "Saturday"}</span>
                    <span className="text-brand-red font-semibold">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-500">
                    <span>{language === 'vi' ? "Chủ Nhật" : "Sunday"}</span>
                    <span>{language === 'vi' ? "Nghỉ" : "Closed"}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right side: Interactive Consultation inquiry form */}
            <div className="lg:col-span-7">
              <div className="bg-gray-50 border border-gray-200 p-8 sm:p-12 rounded-xl">
                <h2 className="font-sans font-bold text-2xl text-gray-900 mb-2">
                  {language === 'vi' ? "Gửi yêu cầu hợp tác" : "Corporate Partnership Inquiry"}
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed mb-8">
                  {language === 'vi' ? (
                    "Quý đối tác vui lòng nhập thông tin liên hệ. Phòng xúc tiến đầu tư kinh doanh của Hoàng Long và kỹ sư hiện trường sẽ phản hồi trong 24 giờ."
                  ) : (
                    "Send your specifications. Our investment division officers and chief engineers will reply within 24 working hours."
                  )}
                </p>

                <form onSubmit={handleInquirySubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-800 uppercase tracking-wider block">
                        {language === 'vi' ? "Họ & Tên *" : "Full Name *"}
                      </label>
                      <input 
                        required
                        type="text"
                        name="fullName"
                        value={inquiryData.fullName}
                        onChange={handleInquiryChange}
                        className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                        placeholder="e.g. Nguyen Van A"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold text-gray-800 uppercase tracking-wider block">
                        {language === 'vi' ? "Số Điện Thoại" : "Phone Number"}
                      </label>
                      <input 
                        type="tel"
                        name="phoneNumber"
                        value={inquiryData.phoneNumber}
                        onChange={handleInquiryChange}
                        className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                        placeholder="+84 000 005 888"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-800 uppercase tracking-wider block">
                      {language === 'vi' ? "Email Doanh nghiệp *" : "Corporate Email *"}
                    </label>
                    <input 
                      required
                      type="email"
                      name="email"
                      value={inquiryData.email}
                      onChange={handleInquiryChange}
                      className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-gray-800 uppercase tracking-wider block">
                      {language === 'vi' ? "Chi tiết nội dung yêu cầu hợp tác *" : "Detailed Specs & Requests *"}
                    </label>
                    <textarea 
                      required
                      rows={4}
                      name="content"
                      value={inquiryData.content}
                      onChange={handleInquiryChange}
                      className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors resize-none"
                      placeholder={language === 'vi' ? "Ghi rõ nhu cầu diện tích nhà xưởng hoặc thông số thiết bị gia công cơ khí..." : "Please mention specific square meters, electrical specs or mechanical OEM designs desired..."}
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={inquiryStatus === 'loading'}
                    className={`w-full sm:w-auto font-sans font-bold text-sm text-white py-4 px-10 rounded transition-all flex items-center justify-center gap-2 ${
                      inquiryStatus === 'success' 
                        ? 'bg-emerald-600 hover:bg-emerald-700' 
                        : 'bg-brand-red hover:bg-brand-red-hover shadow-md shadow-brand-red/10'
                    }`}
                  >
                    {inquiryStatus === 'loading' ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                        <span>{language === 'vi' ? "Đang gửi..." : "Sending..."}</span>
                      </>
                    ) : inquiryStatus === 'success' ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>{language === 'vi' ? "Gửi Thành Công ✓" : "Inquiry Sent ✓"}</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>{language === 'vi' ? "Gửi Yêu Cầu" : "Send Inquiry"}</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
