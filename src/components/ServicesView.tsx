import React from 'react';
import { motion } from 'motion/react';
import { 
  Wrench, 
  Settings, 
  Warehouse, 
  Zap, 
  FileText, 
  Truck, 
  Anchor, 
  Boxes, 
  Download, 
  PhoneCall, 
  Cpu, 
  Clock,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  PackageCheck
} from 'lucide-react';
import { Language } from '../types';

interface ServicesViewProps {
  language: Language;
}

export default function ServicesView({ language }: ServicesViewProps) {
  // Simple state for interactive download/consult demonstration
  const [downloadProgress, setDownloadProgress] = React.useState(false);
  const [consultSubmitted, setConsultSubmitted] = React.useState(false);

  const handleDownload = () => {
    setDownloadProgress(true);
    setTimeout(() => {
      setDownloadProgress(false);
      alert(language === 'vi' 
        ? "Đang tải xuống bộ tài liệu Năng lực doanh nghiệp (Brochure.pdf). Hoàn tất!" 
        : "Downloading Corporate Capabilities Brochure (.pdf). Success!"
      );
    }, 1500);
  };

  const handleConsult = () => {
    setConsultSubmitted(true);
    setTimeout(() => {
      setConsultSubmitted(false);
      alert(language === 'vi'
        ? "Đã gửi yêu cầu tư vấn! Ban đầu tư chiến lược Hoàng Long sẽ liên hệ lại quý khách ngay."
        : "Consultation requested! Hoang Long Strategic Investment Division will reach out shortly."
      );
    }, 1500);
  };

  return (
    <div className="pt-20 overflow-x-hidden">
      {/* Services Hero Header */}
      <section className="relative h-[380px] flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden bg-industrial-blue-900">
        <img 
          alt="Precision structural glass building setup" 
          className="absolute inset-0 w-full h-full object-cover opacity-35"
          referrerPolicy="no-referrer"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIJkVHzTDZVtF6XP8yaRsNXGuh4U-7oQDZ_T0bonBGp5pnkGm5Xp_oiqtvM4ZlBFUmFeb9dn4CwQbKGbmsw2ZzIecQgUizTJ55pON_1oHKEmi3Fsai7rgTnxw050YbipQrZpC5mnGJydYL-O5Y1buFdUiZbDw_tKvmunXgBJmAknoNDrUi2JqHtNq7nwL30LNh52nwq2zJLc7OfwX6K0MOb5tIrDRc96HiAv_dPseDLBjChNCpWPSJ_S8tRmvXRasu-iviu71eQss"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-blue-900/90 to-industrial-blue-900/40" />
        
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4">
          <span className="font-mono text-xs font-extrabold text-industrial-blue-600 tracking-widest uppercase mb-3 block">
            {language === 'vi' ? "HỆ SINH THÁI GIẢI PHÁP" : "OUR ECOSYSTEM"}
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-4 leading-tight">
            {language === 'vi' ? "Giải pháp Chiến lược Cho Sản xuất Toàn diện" : "Strategic Solutions for Industrial Excellence"}
          </h1>
          <p className="font-sans text-base sm:text-lg text-gray-200/80 max-w-2xl">
            {language === 'vi' ? (
              "Thúc đẩy tiêu chuẩn kỹ thuật toàn cầu thông qua thế mạnh sản xuất chính xác, quy hoạch khu công nghiệp đồng bộ, và liên kết logistics."
            ) : (
              "Driving global production standards through precision manufacturing, infrastructure investment, and logistical synergy."
            )}
          </p>
        </div>
      </section>

      {/* Section 1: Sản xuất công nghiệp & Phụ trợ */}
      <section className="py-24 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Texts & Details Column */}
            <div className="lg:col-span-5 space-y-6">
              <div className="h-1 w-16 bg-industrial-blue-600" />
              <h2 className="font-sans font-bold text-3xl text-industrial-blue-900">
                {language === 'vi' ? "Sản xuất công nghiệp & Phụ trợ" : "Industrial Production & Supporting Industries"}
              </h2>
              <p className="font-sans text-base text-gray-600 leading-relaxed">
                {language === 'vi' ? (
                  "Chuyên môn hóa sâu về linh kiện cơ khí chính xác OEM/ODM, bao bì công nghiệp chịu lực cao, và cung ứng vật liệu đặc chủng cho chuỗi cung ứng B2B quốc tế."
                ) : (
                  "Specializing in high-precision OEM/ODM components, durable industrial packaging, and advanced material sourcing for global B2B supply chains."
                )}
              </p>

              <div className="grid grid-cols-1 gap-4 pt-4">
                <div className="flex items-start gap-4 p-5 border border-gray-200 hover:border-industrial-blue-600 transition-colors bg-gray-50/50 rounded">
                  <Cpu className="h-6 w-6 text-industrial-blue-600 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-sans font-bold text-base text-industrial-blue-900">
                      {language === 'vi' ? "Dây chuyền Cơ điện Tiên tiến (Advanced Machine Lines)" : "Advanced Machine Lines"}
                    </h4>
                    <p className="text-gray-600 text-sm mt-1">
                      {language === 'vi' ? "Dập kim loại chính xác cao, lắp ráp mạch tự động hóa tốc độ siêu cấp đạt dung sai micromet." : "High-speed automated production with micron-level precision for electronic and mechanical parts."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-5 border border-gray-200 hover:border-industrial-blue-600 transition-colors bg-gray-50/50 rounded">
                  <PackageCheck className="h-6 w-6 text-industrial-blue-600 mt-1 shrink-0" />
                  <div>
                    <h4 className="font-sans font-bold text-base text-industrial-blue-900">
                      {language === 'vi' ? "Sản xuất Bao bì OEM/ODM (OEM/ODM Packaging)" : "OEM/ODM Packaging"}
                    </h4>
                    <p className="text-gray-600 text-sm mt-1">
                      {language === 'vi' ? "Thiết kế đo ni đóng gói phụ kiện lắp ráp, bảo vệ kết cấu chống sốc va đập khi phân phối quốc tế." : "Customized industrial packaging solutions designed for durability and logistical efficiency."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Images Column */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden rounded shadow-md">
                <img 
                  alt="High-tech robotic arm on assembly lines" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdAlhR2Dzhj5oKqMcLhh8CbydRVwhGpjOa0w7AHoFzcSACx1XvdLTo1DrKhrvoRPNcmNLtqwY_7T2ud1xCsl1uvmZArBBLdUVpTLIN0_BIfg3MQzrKlH2ULnhbOFy6yjUVrONhizHSWW2Q0Ui1G9D9kggQQdSe5dQqKdQFiizBeOXG-4Al5poxXZqw65r4bD2neTjzPjbahYT2BkkLko78Wo3Scnx2imERA8BmlEHTSyA3UeI62ZnrMNif15U1NoXMvDgXFG7XhRM" 
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded shadow-md mt-12">
                <img 
                  alt="Industrial finished components metal cylinder pieces" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA74pll8IOEzD-KSSANmpeDfYchv6vOLWV2wBdfa2pSd23LpfqVM8SkH_TyIVxjgPRjawCPFoyMjShoN6EvBURj4-Za2jqicgufjDBl8amL1uTswt635tr8u_c_sfzMLQh05kIG1tRfJEpzB7Hj0W2u5qDdUHWBKQFudJZihSgRd-xGvQKT1Q1LT44mdWs0cK0uwW3Z1cphpr3yHDse9eozNj2vbQ8CPRfTS_dPtTLecZGb5FHiSJD05jkwKMvA-1-DoS4_wh8hRgc" 
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section 2: Đầu tư & Cho thuê hạ tầng */}
      <section className="bg-industrial-blue-900 py-24 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-16">
            <div className="max-w-xl">
              <span className="font-mono text-xs font-bold text-industrial-blue-600 tracking-widest uppercase mb-3 block">
                STRATEGIC REAL ESTATE & UTILITIES
              </span>
              <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white">
                {language === 'vi' ? "Đầu tư & Cho thuê hạ tầng" : "Infrastructure Investment & Leasing"}
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm text-gray-300">
              {language === 'vi' ? (
                "Phát triển toàn diện quy hoạch cụm công nghiệp, phân phối kho xưởng xây sẵn (RBF) đạt tiêu chuẩn phòng cháy chữa cháy nghiêm ngặt."
              ) : (
                "Comprehensive industrial park development including modern warehouses, robust utility assets, and full legal support for foreign investors."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Sub-asset 1: Warehousing */}
            <div className="relative group aspect-[3/4] overflow-hidden rounded bg-gray-900 shadow">
              <img 
                alt="Large structural factory warehouse rows catalog" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT3bR23UG3mdmpdYE4qOXa8AD07QKX3mxSIc18r9HXhx2p8Q1yAzkC6FHOboZbX_O5wwF86iavWYquHZOpCZ-DRdt_omIf6Q--74eiU5WBNCSXodAWr0WZeK8iaDcwPfXWO6PtlkVpaFB27GriiMqGup4tj2EBdUgxD1PNNIX1JvkrI1GVWFQlpGTB8FyS0Yb3x_KmK8lDpEQmBkfTkH4g1mrHqG8E39hhbwRT5EvawbfwSEQr2CqVwwdTTiemK4Y2y2QGDuz8BoU" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue-900 via-industrial-blue-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="inline-flex p-2 bg-white/10 rounded mb-4"><Warehouse className="h-5 w-5 text-industrial-blue-600" /></span>
                <h3 className="font-sans font-bold text-xl text-white mb-2">Modern Warehousing</h3>
                <p className="text-gray-300 text-xs sm:text-sm font-light">
                  {language === 'vi' ? "Nhà xưởng tiền chế chất lượng cao, trần cao thông thoáng, hỗ trợ phân dải kệ pallet chứa hàng tải lớn." : "Pre-built and custom-built factories meeting international standards for safety and efficiency."}
                </p>
              </div>
            </div>

            {/* Sub-asset 2: Utilities & PCCC */}
            <div className="relative group aspect-[3/4] overflow-hidden rounded bg-gray-900 shadow">
              <img 
                alt="Industrial electricity power station assets and lines" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmQMflsDQUhiJG3a7x9zfDPPmgbKYIeDOx11kjAgBICmsUUw_Gy-A_J1yP388KcnSC7fbzcIVPnL1F01zduQ__-ZcnTHvVF4WW5N4LuEHRSMCmhFXtV5AnWThdPbmFO7PSlEeAkTYNGTcLSzuAGssLTipXyjq6ujJO1Qbvilf5vUm3bwIfPx3AGqlT1nuVv5EELROX3XEmIsOcv2u7y8dt5FtHBNpSUhL21ADIBLN0f4O_JgeSP8Fe7kGY-jRLh1LF0U4qNoRlL0o" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue-900 via-industrial-blue-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="inline-flex p-2 bg-white/10 rounded mb-4"><Zap className="h-5 w-5 text-industrial-blue-600" /></span>
                <h3 className="font-sans font-bold text-xl text-white mb-2">PCCC & Utilities</h3>
                <p className="text-gray-300 text-xs sm:text-sm font-light">
                  {language === 'vi' ? "Trạm biến áp riêng biệt công suất tải cao, hệ thống phòng cháy tự động thẩm duyệt nghiêm ngặt." : "State-of-the-art fire protection, stable electrical grids, and high-capacity water systems."}
                </p>
              </div>
            </div>

            {/* Sub-asset 3: Legal Support */}
            <div className="relative group aspect-[3/4] overflow-hidden rounded bg-gray-900 shadow">
              <img 
                alt="Workspace desk keys documents laptop planning" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBf_mKVLEEsK29N-LB9nnuqSLmqGgKlmYdNIcq4MPRxh70zqVsMeFMuXhmnDIgq36sSTaHxQbWcHobLXYSoYIWgLVzVYybmqgJWjVK8nOMs_I_GP7CxwoIU11n4j43Qq4BYdw5ydgh2l8T6wxbXCtmrEH5dQJhusl8-2SJNw-w_56SLMNMGWe5cI6vJ6tCvhXBkpUXU_omFEapcSivcQw7EHuBygV-bmhknT6ulwPt3KRpHwGOPEPc1mzCZk8W8DY5VunGxbIVd74M" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-blue-900 via-industrial-blue-900/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <span className="inline-flex p-2 bg-white/10 rounded mb-4"><FileText className="h-5 w-5 text-industrial-blue-600" /></span>
                <h3 className="font-sans font-bold text-xl text-white mb-2">Legal Support</h3>
                <p className="text-gray-300 text-xs sm:text-sm font-light">
                  {language === 'vi' ? "Đảm bảo pháp lý đầu tư thông suốt, hỗ trợ thủ tục cấp giấy phép môi trường, xây dựng nhanh chóng." : "Seamless licensing, environmental certification, and full administrative coordination."}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Section 3: Dịch vụ bổ trợ Logistics & Thương mại */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Let Column: Complex Collage Images */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-8">
                  <img 
                    alt="A straight line fleet of white trucks cargo hub" 
                    className="w-full aspect-video object-cover rounded shadow-md"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6riTyaI2FJYQ96gpOYOVGEMRJrkyEuxWmiI6JEkffiuyYwhzfCGo0OUcmtvzv9mFAm1eAb478ftnnbWXYUYeP4AaWowqiZhnIqFy8XxHx7hSh6uBKdnIHVcstJ7kmXuaAyd0zp5ioFEK21c-HEIRxpDdUP9sRF3eq-MKQNs07LXGtdd_oBpnfFegRlvQtvaEcyh_ggXRygcs43obsw4OIsm6pWD2L1fn-81lcGboSQIARhIxEKWgRt-l48w1BujDhmS_tlz8h5sU" 
                  />
                </div>
                <div className="col-span-4 flex flex-col gap-4">
                  <div className="bg-industrial-blue-600 rounded p-4 text-center text-white h-24 sm:h-32 flex flex-col items-center justify-center select-none shadow">
                    <span className="font-sans font-bold text-2xl sm:text-3xl leading-none">24/7</span>
                    <span className="font-mono text-[9px] mt-1 tracking-wider text-white/95 uppercase">
                      {language === 'vi' ? "KẾT NỐI" : "CONNECTIVITY"}
                    </span>
                  </div>
                  <div className="grow rounded overflow-hidden shadow-sm h-24 sm:h-auto">
                    <img 
                      alt="Industrial cargo container sea port load" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuANXN6PzSX17ljxjSd0GqgtUVqwYd_zNN4fz4f9YyuAdo2yfxOqfasRa3nbep9sDo01992EJJEARmCnX-ySv701SML7EJytVTyXZZsPHFP7T7ZAqZkRzep6og5YlomBJUdRqaTkfdnd4VrqTwy4FssdeuWPZjsSK76_jPpJWdVXNQMRZYNJ_xq6NO8gSQ-nBEhpXlyTo01OuafPRLnX48rbGqVqvAeCj1-NWzB5kQC8FbOb6lJJ48kiJeNVY2A5uk323j5G4MTuT50" 
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Descriptions */}
            <div className="lg:col-span-6 order-1 lg:order-2 space-y-8">
              <span className="font-mono text-xs font-bold text-industrial-blue-600 tracking-widest uppercase block">
                SUPPLY CHAIN & TRANSPORT INTEGRATION
              </span>
              <h2 className="font-sans font-bold text-3xl text-industrial-blue-900 leading-snug">
                {language === 'vi' ? "Dịch vụ bổ trợ Logistics & Thương mại" : "Logistics & Trading Auxiliary Services"}
              </h2>
              <div className="w-16 h-[3px] bg-industrial-blue-600" />
              <p className="font-sans text-base text-gray-600 leading-relaxed">
                {language === 'vi' ? (
                  "Đảm bảo sự liên tục thông suốt tối đa cho chuỗi lưu chuyển nguyên nhiên liệu và thành phẩm xuất xưởng thông qua đội ngũ xe trung chuyển công suất lớn."
                ) : (
                  "Ensuring the continuous flow of raw materials and finished products through our integrated trucking fleet and port-connectivity network."
                )}
              </p>

              <div className="space-y-4">
                {[
                  { icon: <Truck className="h-5 w-5 text-gray-700" />, vi: "Quản lý Đội vận tải hỗn hợp chính xác (Truck Fleet Management)", en: "Comprehensive Truck Fleet Management" },
                  { icon: <Anchor className="h-5 w-5 text-gray-700" />, vi: "Liên kết hạ tầng Bến cảng tối ưu (Port & Border Logistics)", en: "Optimized Port & Border Connectivity" },
                  { icon: <Boxes className="h-5 w-5 text-gray-700" />, vi: "Giải pháp bảo quản Nguyên vật liệu thông suốt", en: "Raw Material Supply Chain Solutions" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 bg-gray-50 border-l-4 border-industrial-blue-900 rounded-r">
                    {item.icon}
                    <span className="font-sans text-sm sm:text-base font-semibold text-industrial-blue-900">
                      {language === 'vi' ? item.vi : item.en}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Section Global B2B CTA for Hoang Long capabilities */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gray-100 border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-industrial-blue-900 tracking-tight">
            {language === 'vi' ? "Tăng Tốc Chiến Lược Sản Xuất Với Chúng Tôi" : "Empower Your Production Strategy"}
          </h2>
          <p className="font-sans text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            {language === 'vi' ? (
              "Hợp tác bền vững cùng Hoàng Long để tiếp cận hạ tầng chuẩn mực cao và đội ngũ kỹ sư vận hành nhà xưởng chính xác giàu kinh nghiệm."
            ) : (
              "Partner with Hoang Long to access world-class industrial infrastructure and high-precision manufacturing expertise."
            )}
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button 
              onClick={handleDownload}
              disabled={downloadProgress}
              className="px-8 py-4 bg-industrial-blue-900 hover:bg-industrial-blue-800 disabled:opacity-50 text-white font-sans font-bold rounded transition-all flex items-center gap-2 shadow-sm"
            >
              <Download className={`h-4 w-4 ${downloadProgress ? 'animate-bounce' : ''}`} />
              {downloadProgress 
                ? (language === 'vi' ? "Đang tải tài liệu..." : "Downloading...") 
                : (language === 'vi' ? "Tải Tài liệu Năng lực (Portfolio)" : "Download Portfolio")
              }
            </button>
            <button 
              onClick={handleConsult}
              disabled={consultSubmitted}
              className="px-8 py-4 border-2 border-industrial-blue-900 text-industrial-blue-900 hover:bg-zinc-800 hover:text-white font-sans font-bold rounded transition-all duration-350 flex items-center gap-2"
            >
              <PhoneCall className="h-4 w-4" />
              {consultSubmitted 
                ? (language === 'vi' ? "Đã gửi thông tin" : "Submitted")
                : (language === 'vi' ? "Yêu cầu Liên hệ Tư vấn" : "Consult Our Team")
              }
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
