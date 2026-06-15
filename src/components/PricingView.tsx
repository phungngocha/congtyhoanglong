import React from 'react';
import { motion } from 'motion/react';
import { 
  Check, 
  HelpCircle, 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  FileText, 
  Zap, 
  ShieldCheck, 
  Flame, 
  Clock, 
  Send,
  PieChart
} from 'lucide-react';
import { Language } from '../types';

interface PricingViewProps {
  language: Language;
}

export default function PricingView({ language }: PricingViewProps) {
  // Form States
  const [fullName, setFullName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  
  // Custom Selection Form States
  const [areaRange, setAreaRange] = React.useState('1000-2500');
  const [selectedFloor, setSelectedFloor] = React.useState<number>(1);
  const [specificRequirements, setSpecificRequirements] = React.useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFullName('');
        setPhone('');
        setEmail('');
        setSpecificRequirements('');
      }, 5000);
    }, 1200);
  };

  return (
    <div className="pt-20 bg-[#FDFCFA] min-h-screen">
      {/* Immersive Header Banner */}
      <section className="relative bg-industrial-blue-900 text-white py-16 px-4 overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-brand-red/10 blur-[140px] rounded-full -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] bg-brand-gold/10 blur-[120px] rounded-full -ml-20 -mb-20" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10 space-y-4">
          <span className="font-mono text-xs font-bold text-brand-gold tracking-widest uppercase bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            {language === 'vi' ? "BÁO GIÁ CÔNG KHAI - MINH BẠCH - KHÔNG PHÍ ẨN" : "PUBLIC TRANSPARENT PRICING - NO HIDDEN FEES"}
          </span>
          <h1 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-white">
            {language === 'vi' ? "Bảng Giá Thuê Kho Xưởng Hoàng Long" : "Transparent Rental Quotations"}
          </h1>
          <p className="font-sans text-gray-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {language === 'vi' ? (
              "Chúng tôi cam kết 100% minh bạch, không phụ phí phát sinh bừa bãi. Khách hàng chỉ thanh toán đúng diện tích thực tế sử dụng và công suất dịch vụ yêu cầu."
            ) : (
              "Strictly 0% hidden overhead. You only pay for the exact space requested and the precise energy/service capacities used."
            )}
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Transparent Public Pricing Policy cards */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="font-mono text-xs font-bold text-brand-red tracking-widest uppercase block mb-2">
              {language === 'vi' ? "CAM KẾT DOANH NGHIỆP" : "OUR INTEGRITY PROMISE"}
            </span>
            <h2 className="font-sans font-bold text-2xl sm:text-3xl text-gray-900">
              {language === 'vi' ? "Hợp đồng minh bạch, đúng phần sử dụng" : "Pay Only What You Utilize"}
            </h2>
            <div className="flex gap-1.5 mt-3 mb-6">
              <div className="w-12 h-[3.5px] bg-brand-red rounded-full" />
              <div className="w-4 h-[3.5px] bg-brand-gold rounded-full" />
            </div>
            <p className="text-gray-600 font-sans text-sm leading-relaxed">
              {language === 'vi' ? (
                "Hệ thống kho bãi Hoàng Long áp dụng quy trình kiểm kê cơ điện thế hệ mới, bàn giao mặt bằng với hồ sơ kỹ thuật đồng bộ, thẩm duyệt PCCC an toàn trước khi vận hành."
              ) : (
                "Hoang Long warehouse ecosystems integrate automated electrical panel reading and transparent base rent. Ground-plan compliance papers are approved before entry."
              )}
            </p>
          </div>

          {/* Key Rates Cards */}
          <div className="space-y-4">
            <h3 className="font-sans font-bold text-base text-gray-900 border-b border-gray-200 pb-2">
              {language === 'vi' ? "Đơn giá thuê danh nghĩa công khai" : "Standard Base Rental Rates"}
            </h3>

            {/* Floor 1 rate */}
            <div className="bg-white border-l-4 border-brand-red p-5 rounded shadow-sm flex items-center justify-between hover:scale-[1.01] transition-transform">
              <div>
                <span className="font-mono text-[10px] font-bold text-gray-400 block uppercase">FLOOR 01</span>
                <span className="font-sans font-bold text-base text-gray-900">
                  {language === 'vi' ? "Hạ tầng Tầng 1 (Chịu tải lớn)" : "Floor 1 (Heavy Duty & High Clearance)"}
                </span>
                <span className="text-xs text-gray-500 block mt-1">Sàn bê tông sợi thép cường lực 5 tấn/m², vách panel EPS kép</span>
              </div>
              <div className="text-right">
                <span className="font-sans font-black text-xl text-brand-red">$4</span>
                <span className="text-xs text-gray-400 block font-mono">/ m² / tháng</span>
              </div>
            </div>

            {/* Floor 2 rate */}
            <div className="bg-white border-l-4 border-brand-gold p-5 rounded shadow-sm flex items-center justify-between hover:scale-[1.01] transition-transform">
              <div>
                <span className="font-mono text-[10px] font-bold text-gray-400 block uppercase">FLOOR 02</span>
                <span className="font-sans font-bold text-base text-gray-900">
                  {language === 'vi' ? "Hạ tầng Tầng 2 (Lắp ráp chính xác)" : "Floor 2 (Precision & Electronic Prep)"}
                </span>
                <span className="text-xs text-gray-500 block mt-1">Sàn chịu tải 1.5 tấn/m², hệ thống điều hòa & thảm ESD</span>
              </div>
              <div className="text-right">
                <span className="font-sans font-black text-xl text-brand-gold">$3.5</span>
                <span className="text-xs text-gray-400 block font-mono">/ m² / tháng</span>
              </div>
            </div>

            {/* Floor 3 rate */}
            <div className="bg-white border-l-4 border-gray-400 p-5 rounded shadow-sm flex items-center justify-between hover:scale-[1.01] transition-transform">
              <div>
                <span className="font-mono text-[10px] font-bold text-gray-400 block uppercase">FLOOR 03</span>
                <span className="font-sans font-bold text-base text-gray-900">
                  {language === 'vi' ? "Hạ tầng Tầng 3 (Hành chính & Lưu chứa)" : "Floor 3 (Lightweight & Executive)"}
                </span>
                <span className="text-xs text-gray-500 block mt-1">Hệ trần thạch cao cách âm, đèn chiếu sáng thông minh</span>
              </div>
              <div className="text-right">
                <span className="font-sans font-black text-xl text-gray-800">$</span>
                <span className="text-xs text-gray-400 block font-mono">/ m² / tháng</span>
              </div>
            </div>
          </div>

          {/* Volume Discounts */}
          <div className="bg-amber-50/50 border border-brand-gold/30 p-6 rounded-lg space-y-3">
            <div className="flex items-center gap-2 text-brand-gold">
              <TrendingUp className="h-5 w-5" />
              <h4 className="font-sans font-bold text-sm uppercase tracking-wider">
                {language === 'vi' ? "Chính sách ưu tiên quy mô" : "Volume Discount Policy"}
              </h4>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed font-sans">
              {language === 'vi' ? (
                "Doanh nghiệp đăng ký thuê diện tích dài hạn sẽ tự động hưởng ưu đãi giảm trực tiếp vào đơn giá thuê cơ bản:"
              ) : (
                "Our standardized discounting engine automatically scales with your footprint to yield compound savings:"
              )}
            </p>
            <div className="grid grid-cols-3 gap-2 text-center pt-1 font-mono text-[11px]">
              <div className="bg-white p-2 rounded border border-gray-200">
                <div className="text-gray-400 font-bold">&gt;= 1,000 m²</div>
                <div className="text-brand-red font-extrabold text-sm mt-0.5">-3%</div>
              </div>
              <div className="bg-white p-2 rounded border border-gray-200">
                <div className="text-gray-400 font-bold">&gt;= 2,500 m²</div>
                <div className="text-brand-red font-extrabold text-sm mt-0.5">-7%</div>
              </div>
              <div className="bg-white p-2 rounded border border-gray-200">
                <div className="text-gray-400 font-bold">&gt;= 5,000 m²</div>
                <div className="text-brand-red font-extrabold text-sm mt-0.5">-12%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Custom Consultation & Quote Request Intake Form (Calculator removed) */}
        <div className="lg:col-span-7 bg-white border border-gray-200/80 rounded-xl shadow-lg p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 border-b border-gray-100 pb-5">
            <div className="p-2 bg-brand-red/10 rounded text-brand-red">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-sans font-bold text-xl text-gray-900">
                {language === 'vi' ? "Đăng Ký Nhận Báo Giá Hoàn Chỉnh" : "Request a Certified Sealed Quotation"}
              </h3>
              <p className="text-xs text-gray-500">
                {language === 'vi' ? "Lấy hồ sơ dự toán chi tiết, sơ đồ bố trí & bảng kê pháp lý" : "Request formal PDF budget quotes, blueprint layouts & legal checklists"}
              </p>
            </div>
          </div>

          {submitted ? (
            <div className="p-8 bg-emerald-50 rounded border border-emerald-200 text-center space-y-3">
              <Check className="h-10 w-10 text-emerald-600 mx-auto" />
              <p className="font-sans font-bold text-gray-900 text-sm sm:text-base">
                {language === 'vi' ? "Yêu Cầu Đã Được Tiếp Nhận!" : "Inquiry Submitted Successfully!"}
              </p>
              <p className="text-xs text-gray-650 leading-relaxed font-light">
                {language === 'vi' ? (
                  "Cảm ơn quý khách. Bộ phận xúc tiến đầu tư phát triển Hoàng Long sẽ gửi email bản báo giá đóng dấu chính thức kèm bản vẽ kỹ thuật chi tiết trong vòng 4 tiếng làm việc."
                ) : (
                  "Thank you. Hoang Long Industrial Zone's investment manager will reach out and email a formal quotation along with blueprint layouts within 4 business hours."
                )}
              </p>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-5 font-sans">
              <div className="space-y-4">
                
                {/* Contact Full Name */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
                    {language === 'vi' ? "1. Họ và tên người liên hệ đại diện *" : "1. Contact Representative Name *"}
                  </label>
                  <input 
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={language === 'vi' ? "Nhập họ tên đầy đủ..." : "Enter full name..."}
                    className="w-full bg-white border border-gray-300 rounded px-3.5 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
                      {language === 'vi' ? "2. Số điện thoại liên lạc *" : "2. Mobile Number *"}
                    </label>
                    <input 
                      required
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={language === 'vi' ? "Ví dụ: 0912345678" : "e.g. +84 912 345 678"}
                      className="w-full bg-white border border-gray-300 rounded px-3.5 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>

                  {/* Corporate Email */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
                      {language === 'vi' ? "3. Địa chỉ Email doanh nghiệp *" : "3. Corporate Email *"}
                    </label>
                    <input 
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={language === 'vi' ? "contact@doanhnghiep.com" : "contact@company.com"}
                      className="w-full bg-white border border-gray-300 rounded px-3.5 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                    />
                  </div>
                </div>

                {/* Expected Area size selection dropdown */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
                    {language === 'vi' ? "4. Diện tích nhà xưởng dự tính thuê (m²) *" : "4. Target Floor Area (m²) *"}
                  </label>
                  <select 
                    value={areaRange}
                    onChange={(e) => setAreaRange(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded px-3.5 py-3 text-sm focus:outline-none focus:border-brand-red transition-colors"
                  >
                    <option value="500-1000">{language === 'vi' ? "Dưới 1.000 m²" : "Under 1,000 m²"}</option>
                    <option value="1000-2500">{language === 'vi' ? "Từ 1.000 m² đến 2.500 m²" : "1,000 m² - 2,500 m²"}</option>
                    <option value="2500-5000">{language === 'vi' ? "Từ 2.500 m² đến 5.000 m²" : "2,500 m² - 5,000 m²"}</option>
                    <option value="5000-10000">{language === 'vi' ? "Từ 5.000 m² đến 10.000 m²" : "5,000 m² - 10,000 m²"}</option>
                    <option value="over-10000">{language === 'vi' ? "Trên 10.000 m²" : "Over 10,000 m²"}</option>
                  </select>
                </div>

                {/* Floor Level selection */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
                    {language === 'vi' ? "5. Chọn phân khu tầng nhà xưởng *" : "5. Preferred Factory Floor Level *"}
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((floor) => {
                      const isActive = selectedFloor === floor;
                      const rate = floor === 1 ? "$4" : floor === 2 ? "$3.5" : "$";
                      return (
                        <button
                          key={floor}
                          type="button"
                          onClick={() => setSelectedFloor(floor)}
                          className={`p-3 rounded-lg border text-center transition-all ${
                            isActive 
                              ? 'border-brand-red bg-brand-red/5 text-brand-red font-bold' 
                              : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                          }`}
                        >
                          <div className="text-[11px] font-mono font-bold">TẦNG {floor}</div>
                          <div className="text-xs font-black mt-0.5">{rate}/m²</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Specific Requirements Area */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-700 block uppercase tracking-wider">
                    {language === 'vi' ? "6. Yêu cầu phụ trợ hoặc ghi chú thêm (không bắt buộc)" : "6. Specific Industry Needs & Requirements (Optional)"}
                  </label>
                  <textarea 
                    rows={3}
                    value={specificRequirements}
                    onChange={(e) => setSpecificRequirements(e.target.value)}
                    placeholder={language === 'vi' ? "Ví dụ: Yêu cầu tải điện áp trạm riêng kVA, PCCC tự động, bể chứa chất thải..." : "e.g. Specialized power rating, backup storage, clean-room standards, HVAC systems..."}
                    className="w-full bg-white border border-gray-300 rounded px-3.5 py-2.5 text-xs focus:outline-none focus:border-brand-red transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-brand-red hover:bg-brand-red-hover text-white text-xs py-4.5 px-6 font-bold rounded transition-colors flex items-center justify-center gap-2 shadow-md shadow-brand-red/10 active:scale-[0.99]"
              >
                {loading ? (
                  <div className="h-4 w-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
                <span className="uppercase tracking-wider">
                  {language === 'vi' ? "Gửi Yêu Cầu Nhận Báo Giá Bản Đóng Dấu" : "Submit Request & Get Certified PDF"}
                </span>
              </button>

              <div className="text-center">
                <span className="text-[10px] text-gray-400 font-mono">
                  {language === 'vi' ? "* Thông tin bảo mật hoàn toàn theo tiêu chuẩn ISO 27001" : "* 100% Confidential & Secure complying with ISO 27001"}
                </span>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
