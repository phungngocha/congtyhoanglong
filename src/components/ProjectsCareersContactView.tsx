import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Flame, 
  Layers, 
  Briefcase, 
  Cpu, 
  Boxes, 
  Vote, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  CheckCircle, 
  DollarSign, 
  HeartHandshake, 
  Utensils, 
  ChevronRight,
  Upload,
  Calendar,
  Building,
  Send,
  X
} from 'lucide-react';
import { Language, CareerJob, CareerApplication, InquiryFormData } from '../types';
import { CAREER_JOBS } from '../data';

interface ProjectsCareersContactViewProps {
  language: Language;
}

export default function ProjectsCareersContactView({ language }: ProjectsCareersContactViewProps) {
  // Application modal state
  const [selectedJob, setSelectedJob] = React.useState<CareerJob | null>(null);
  
  // Application form data
  const [appForm, setAppForm] = React.useState<CareerApplication>({
    jobId: '',
    jobTitle: '',
    fullName: '',
    phoneNumber: '',
    email: '',
    message: ''
  });
  const [appSuccess, setAppSuccess] = React.useState(false);
  const [appLoading, setAppLoading] = React.useState(false);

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

  // Resume file name mock state
  const [fileName, setFileName] = React.useState<string | null>(null);

  const handleApplyClick = (job: CareerJob) => {
    setSelectedJob(job);
    setAppForm({
      jobId: job.id,
      jobTitle: job.titleEn,
      fullName: '',
      phoneNumber: '',
      email: '',
      message: ''
    });
    setFileName(null);
    setAppSuccess(false);
  };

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

  const handleAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appForm.fullName || !appForm.email || !appForm.phoneNumber) {
      alert(language === 'vi' ? "Vui lòng hoàn thành mọi thông tin cần thiết" : "Please complete all required fields");
      return;
    }
    setAppLoading(true);
    setTimeout(() => {
      setAppLoading(false);
      setAppSuccess(true);
      setTimeout(() => {
        setSelectedJob(null);
        setAppSuccess(false);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="pt-20 overflow-x-hidden">
      
      {/* Featured Projects Spotlight Section */}
      <section className="relative w-full py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          
          <div className="w-full lg:w-1/2 z-10 space-y-6">
            <span className="font-mono text-xs font-bold text-industrial-blue-600 mb-2 block tracking-widest uppercase">
              {language === 'vi' ? "CÔNG TRÌNH TIÊU BIỂU 2024" : "KEY PROJECTS 2024"}
            </span>
            <h1 className="font-sans font-bold text-3xl sm:text-4xl text-industrial-blue-900 leading-tight">
              {language === 'vi' ? "Tổ hợp Nhà xưởng sản xuất Hoàng Long" : "Hoang Long Industrial Factory Complex"}
            </h1>
            <p className="font-sans text-base text-gray-600 leading-relaxed max-w-xl">
              {language === 'vi' ? (
                "Khu phức hợp công nghiệp hàng đầu được thiết kế với độ chính xác cao về mặt kỹ thuật, thẩm mỹ hiện đại và các tiêu chuẩn toàn cầu đáp ứng việc sản xuất và vận chuyển quy mô cực đại."
              ) : (
                "A flagship industrial complex designed with precision engineering, modern aesthetics, and global standards for large-scale production and logistics."
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border border-gray-200 text-industrial-blue-900 rounded shrink-0">
                  <ShieldCheck className="h-5 w-5 text-industrial-blue-600" />
                </div>
                <div className="font-sans text-sm font-semibold text-gray-800">
                  {language === 'vi' ? "Bảo vệ 24/7" : "24/7 Security"}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border border-gray-200 text-industrial-blue-900 rounded shrink-0">
                  <Flame className="h-5 w-5 text-industrial-blue-600" />
                </div>
                <div className="font-sans text-sm font-semibold text-gray-800">
                  {language === 'vi' ? "Chuẩn PCCC quốc tế" : "PCCC Standards"}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border border-gray-200 text-industrial-blue-900 rounded shrink-0">
                  <Layers className="h-5 w-5 text-industrial-blue-600" />
                </div>
                <div className="font-sans text-sm font-semibold text-gray-800">
                  {language === 'vi' ? "Kiến trúc Hiện đại" : "Modern Design"}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 relative">
            <div className="aspect-video bg-gray-100 overflow-hidden rounded-lg shadow-lg">
              <img 
                alt="Modern Architecture of Hoang Long Factory Complex" 
                className="w-full h-full object-cover shadow hover:scale-[1.02] transition-transform duration-700"
                referrerPolicy="no-referrer"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKqsStUILqECVEdDa-7Baf3F9iv_m4aS_WoYWg1MOL3VgAJzTMnPPdy4-qZw2UfK2NsVHiElYYFInvHDaSiDjLUniQmxVCGiASdOI5td0f-WXOJYugFpQsQEp-MsAu8tCqGdk8KkOH8rEjjEJQe0blKLGyeT81rP2siXbpcuWqCB4DawMh29c4g_vcsTgXI9T5EHOPPGzFq0tigmGxLYz05rSTQIdejNnkpD8-QBHhNtwIQsTGvKglJVwVmJnIjkHN2QeZ_1FfSRg" 
              />
            </div>
            {/* Decovative geometric accent tag */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-r-4 border-b-4 border-industrial-blue-600 rounded-br-lg hidden sm:block -z-10" />
          </div>

        </div>
      </section>

      {/* Recruitment & Careers section */}
      <section className="bg-industrial-blue-900 py-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="font-sans font-bold text-3xl sm:text-4xl">
              {language === 'vi' ? "Gia Nhập Đội Ngũ Hoàng Long" : "Gia Nhập Đội Ngũ Hoàng Long"}
            </h2>
            <div className="w-16 h-[2px] bg-industrial-blue-600 mx-auto my-4" />
            <p className="font-sans text-sm sm:text-base text-gray-350 max-w-xl mx-auto">
              {language === 'vi' ? (
                "Chúng tôi liên tục tuyển dụng những nhân sự tận tụy nhằm kiến tạo vững chắc các dự án hạ tầng lớn của quốc gia."
              ) : (
                "We are looking for pioneering spirits to build the future of industrial production and infrastructure."
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Benefits left column card */}
            <div className="lg:col-span-4 bg-white/5 border border-white/10 p-8 rounded flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs font-bold text-success-green tracking-widest mb-3 block uppercase">
                  WHY JOIN US
                </span>
                <h3 className="font-sans font-bold text-xl mb-8">
                  {language === 'vi' ? "Quyền lợi Nhân viên" : "Employee Benefits"}
                </h3>

                <ul className="space-y-6 text-gray-200">
                  <li className="flex items-start gap-4">
                    <span className="p-2 bg-white/5 rounded text-success-green shrink-0">
                      <DollarSign className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-sm sm:text-base">
                        {language === 'vi' ? "Lương Thưởng Cạnh Tranh" : "Competitive Salary"}
                      </p>
                      <p className="text-gray-400 text-xs sm:text-sm mt-1">
                        {language === 'vi' ? "Thu nhập ổn định và xứng đáng với năng lực cống hiến." : "Market-leading compensation and rewards dynamic."}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="p-2 bg-white/5 rounded text-success-green shrink-0">
                      <HeartHandshake className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-sm sm:text-base">
                        {language === 'vi' ? "Bảo hiểm Thân thể Toàn phần" : "Premium Insurance"}
                      </p>
                      <p className="text-gray-400 text-xs sm:text-sm mt-1">
                        {language === 'vi' ? "Chăm sóc sức khỏe y tế chất lượng cao an tâm làm việc." : "Comprehensive health, injury, and safety protocols."}
                      </p>
                    </div>
                  </li>

                  <li className="flex items-start gap-4">
                    <span className="p-2 bg-white/5 rounded text-success-green shrink-0">
                      <Utensils className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-sm sm:text-base">
                        {language === 'vi' ? "Hỗ trợ Ăn ca Dinh dưỡng" : "Meal Allowance"}
                      </p>
                      <p className="text-gray-400 text-xs sm:text-sm mt-1">
                        {language === 'vi' ? "Các phần ăn nóng sốt bảo đảm năng lượng tinh anh hằng ngày." : "Daily high-quality, hygiene inspected nutrition meals."}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <button 
                onClick={() => alert(language === 'vi' ? "Chính sách nhân sự Hoàng Long hỗ trợ tối đa sự gắn kết bền vững của người lao động!" : "Our human resource code ensures lasting bonding with our talents!")}
                className="mt-8 w-full bg-industrial-blue-600 hover:bg-industrial-blue-500 py-3 rounded text-center text-xs font-bold font-mono tracking-wider transition-colors"
              >
                {language === 'vi' ? "XEM CHI TIẾT CHÍNH SÁCH" : "VIEW ALL POLICIES"}
              </button>
            </div>

            {/* Career Listings right columns */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              {CAREER_JOBS.map((job) => {
                const isSpecial = job.id === 'job-03';
                return (
                  <div 
                    key={job.id} 
                    className="bg-white p-6 sm:p-8 rounded hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div className="p-3 bg-gray-50 rounded text-industrial-blue-900 border border-gray-100">
                        {job.id === 'job-01' ? <Cpu className="h-6 w-6 text-industrial-blue-600" /> : 
                         job.id === 'job-02' ? <Boxes className="h-6 w-6 text-industrial-blue-600" /> : 
                         <Building className="h-6 w-6 text-industrial-blue-600" />}
                      </div>
                      <span className={`px-3 py-1 font-mono text-[10px] font-bold tracking-wider uppercase rounded ${job.tagStyle}`}>
                        {language === 'vi' ? job.tagVi : job.tagEn}
                      </span>
                    </div>

                    <div className={isSpecial ? "sm:flex justify-between items-end gap-6" : ""}>
                      <div className="space-y-2">
                        <h4 className="font-sans font-bold text-lg sm:text-xl text-industrial-blue-900">
                          {language === 'vi' ? job.titleVi : job.titleEn}
                        </h4>
                        <p className="text-gray-600 font-sans text-sm max-w-xl">
                          {language === 'vi' ? job.descriptionVi : job.descriptionEn}
                        </p>
                      </div>

                      <button 
                        onClick={() => handleApplyClick(job)}
                        className="mt-6 sm:mt-0 flex items-center gap-2 text-industrial-blue-600 hover:text-industrial-blue-900 text-sm font-bold scale-95 hover:scale-100 transition-all shrink-0"
                      >
                        <span>{language === 'vi' ? "Nộp Đơn Ngay" : "Apply Now"}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Stay Informed Newsletter box */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gray-50 border border-gray-200/60 p-8 sm:p-12 md:p-16 rounded-xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="z-10 text-center md:text-left space-y-2">
            <h2 className="font-sans font-bold text-xl sm:text-2xl text-industrial-blue-900">
              {language === 'vi' ? "Đăng ký nhận thông tin quy hoạch dự án mới" : "Stay informed about our projects"}
            </h2>
            <p className="font-sans text-sm text-gray-500 max-w-md">
              {language === 'vi' ? "Nhận newsletter hàng tháng về tiến độ quỹ đất của Hoàng Long JSC tại Hưng Yên." : "Join our monthly newsletter for investment insights and logistics land bank progress."}
            </p>
          </div>

          <form onSubmit={handleNewsSubmit} className="z-10 w-full md:w-auto flex flex-col sm:flex-row gap-3 shrink-0">
            <input 
              required
              value={newsEmail}
              onChange={(e) => setNewsEmail(e.target.value)}
              className="border border-gray-300 bg-white px-5 py-3 text-sm focus:border-industrial-blue-600 outline-none w-full sm:w-72 rounded placeholder:text-gray-400" 
              placeholder={language === 'vi' ? "Email công việc của bạn" : "Your work email"} 
              type="email" 
            />
            <button 
              type="submit" 
              disabled={newsSuccess}
              className="bg-industrial-blue-900 hover:bg-black text-white text-sm py-3 px-6 font-bold rounded transition-colors whitespace-nowrap"
            >
              {newsSuccess ? (language === 'vi' ? "Đã Đăng Ký ✓" : "Subscribed ✓") : (language === 'vi' ? "Đăng Ký" : "Subscribe")}
            </button>
          </form>

          {/* Subdued design background icon decoration */}
          <div className="absolute right-0 top-0 opacity-[0.02] pointer-events-none select-none translate-x-12 translate-y-12">
            <Briefcase className="h-[250px] w-[250px]" />
          </div>
        </div>
      </section>

      {/* Inquiry Form & Headquarters Details Area */}
      <section id="contact-form-section" className="border-t border-gray-200 bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            {/* Left side: Headquarters info card & Satellite map */}
            <div className="lg:col-span-5 space-y-8">
              
              <div className="bg-white border border-gray-200 p-8 rounded shadow-sm space-y-6">
                
                {/* Headquarters Header */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 bg-gray-50 rounded border border-gray-100 text-industrial-blue-600 shrink-0">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-sans font-bold text-xl text-industrial-blue-900">
                      {language === 'vi' ? "Trụ sở chính" : "Headquarters"}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      {language === 'vi' ? "KCN Phố Nối A, Hưng Yên, Việt Nam" : "Pho Noi A Industrial Park, Hung Yen, Vietnam"}
                    </p>
                  </div>
                </div>

                {/* Map image snapshot */}
                <div className="aspect-video w-full border border-gray-200/80 rounded overflow-hidden select-none relative group">
                  <img 
                    alt="Satellite view of Hung Yen industrial park" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                    referrerPolicy="no-referrer"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxs7_d7nTvCf5ZiDJ3bqNVH6Js3cXaDEOJnjhzJFgvLbhd-xHAPZLOaVd9Qn53Dp9CXK2WZpGii514kuTgk8LZGslGUNQTvvxq8ZGTxjM4PKW44Y-mlr-BSAAJE_A0ljoJrx0IibeOlMIMoom5WLf6V03flaEz7zrDNVnUs-OMM4TW5gAYUFfc3Xfhcta-t6-SCrig2XQEmii48zo4ojgkHvul9MoBvLPhIAvlgwgPokaHpxaoU40w96A0VewRStumrPT91c7aGiI" 
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors pointer-events-none" />
                </div>

                {/* Communication channels */}
                <div className="space-y-4 pt-2">
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Mail className="h-4 w-4 text-industrial-blue-600 shrink-0" />
                    <span>contact@hoanglongjsc.com.vn</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-700">
                    <Phone className="h-4 w-4 text-industrial-blue-600 shrink-0" />
                    <span>+84 (0) 221 3900 888</span>
                  </div>
                </div>

              </div>

              {/* Business hours detail item */}
              <div className="bg-industrial-blue-900 rounded p-8 text-white space-y-4">
                <h4 className="font-sans font-bold text-lg flex items-center gap-2">
                  <Clock className="h-5 w-5 text-industrial-blue-600" />
                  {language === 'vi' ? "Giờ làm việc" : "Operational Hours"}
                </h4>
                <div className="space-y-3 font-mono text-xs sm:text-sm text-gray-200">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span>{language === 'vi' ? "Thứ Hai - Thứ Sáu" : "Monday - Friday"}</span>
                    <span className="text-industrial-blue-600 font-bold">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span>{language === 'vi' ? "Thứ Bảy" : "Saturday"}</span>
                    <span className="text-industrial-blue-600 font-bold">08:00 - 17:00</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-400">
                    <span>{language === 'vi' ? "Chủ Nhật" : "Sunday"}</span>
                    <span>{language === 'vi' ? "Nghỉ" : "Closed"}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right side: Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-gray-50 border border-gray-200 p-8 sm:p-12 rounded-lg">
                <h2 className="font-sans font-bold text-2xl text-industrial-blue-900 mb-2">
                  {language === 'vi' ? "Mẫu yêu cầu tư vấn" : "Inquiry Form"}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                  {language === 'vi' ? (
                    "Gửi thông tin cho các hoạt động đầu tư hạ tầng hoặc sản xuất cơ khí. Đội ngũ chuyên trách của Hoàng Long sẽ liên hệ phản hồi trong 24 giờ."
                  ) : (
                    "Submit your request for partnership, infrastructure projects, or industrial inquiries. Our executive team will respond within 24 hours."
                  )}
                </p>

                <form onSubmit={handleInquirySubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-industrial-blue-900 block">
                        {language === 'vi' ? "Họ & Tên *" : "Full Name *"}
                      </label>
                      <input 
                        required
                        type="text"
                        name="fullName"
                        value={inquiryData.fullName}
                        onChange={handleInquiryChange}
                        className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-industrial-blue-600 transition-colors"
                        placeholder="e.g. Nguyen Van A"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-industrial-blue-900 block">
                        {language === 'vi' ? "Số Điện Thoại" : "Phone Number"}
                      </label>
                      <input 
                        type="tel"
                        name="phoneNumber"
                        value={inquiryData.phoneNumber}
                        onChange={handleInquiryChange}
                        className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-industrial-blue-600 transition-colors"
                        placeholder="+84 000 005 888"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-industrial-blue-900 block">
                      {language === 'vi' ? "Email Doanh nghiệp *" : "Corporate Email *"}
                    </label>
                    <input 
                      required
                      type="email"
                      name="email"
                      value={inquiryData.email}
                      onChange={handleInquiryChange}
                      className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-industrial-blue-600 transition-colors"
                      placeholder="name@company.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-industrial-blue-900 block">
                      {language === 'vi' ? "Nội dung yêu cầu / Câu hỏi *" : "Inquiry Content *"}
                    </label>
                    <textarea 
                      required
                      rows={4}
                      name="content"
                      value={inquiryData.content}
                      onChange={handleInquiryChange}
                      className="w-full bg-white border border-gray-300 rounded px-4 py-3 text-sm focus:outline-none focus:border-industrial-blue-600 transition-colors resize-none"
                      placeholder={language === 'vi' ? "Vui lòng ghi rõ nhu cầu nhà xưởng hoặc hỗ trợ logistic..." : "How can we assist your industrial or infrastructure goals?"}
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={inquiryStatus === 'loading'}
                    className={`w-full sm:w-auto font-sans font-bold text-sm text-white py-4 px-10 rounded transition-all flex items-center justify-center gap-2 ${
                      inquiryStatus === 'success' 
                        ? 'bg-success-green hover:bg-success-green' 
                        : 'bg-industrial-blue-900 hover:bg-industrial-blue-800'
                    }`}
                  >
                    {inquiryStatus === 'loading' ? (
                      <>
                        <div className="h-4 w-4 border-2 border-white/60 border-t-white rounded-full animate-spin" />
                        <span>{language === 'vi' ? "Đang xử lý..." : "Sending..."}</span>
                      </>
                    ) : inquiryStatus === 'success' ? (
                      <>
                        <CheckCircle className="h-4 w-4" />
                        <span>{language === 'vi' ? "Đã Gửi Thành Công ✓" : "Inquiry Sent ✓"}</span>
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

      {/* Recruitment Modal popup */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-lg shadow-xl max-w-lg w-full overflow-hidden"
            >
              <div className="bg-industrial-blue-900 text-white p-6 justify-between flex items-center">
                <div>
                  <span className="font-mono text-[9px] font-bold text-industrial-blue-600 tracking-widest uppercase">
                    HOANG LONG RECRUITMENT
                  </span>
                  <p className="font-sans font-bold text-lg">
                    {language === 'vi' ? "Nộp đơn ứng tuyển: " : "Apply for Job: "}
                    {language === 'vi' ? selectedJob.titleVi : selectedJob.titleEn}
                  </p>
                </div>
                <button 
                  onClick={() => setSelectedJob(null)}
                  className="p-1 hover:bg-white/10 rounded transition-colors text-white/80 hover:text-white"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {appSuccess ? (
                <div className="p-8 text-center space-y-4">
                  <div className="inline-flex p-4 bg-emerald-50 rounded-full text-success-green animate-bounce">
                    <CheckCircle className="h-10 w-10" />
                  </div>
                  <h3 className="font-sans font-bold text-xl text-industrial-blue-900">
                    {language === 'vi' ? "Gửi Hồ Sơ Thành Công!" : "Application Received!"}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {language === 'vi' ? "Cảm ơn bạn đã quan tâm. Ban nhân sự Hoàng Long JSC sẽ xem xét hồ sơ và liên hệ sớm." : "Thank you for apply. We will analyze your qualifications and get back of you shortly."}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleAppSubmit} className="p-6 space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700">{language === 'vi' ? "Họ tên * " : "Full name *"}</label>
                    <input 
                      required
                      type="text"
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-industrial-blue-600 outline-none"
                      value={appForm.fullName}
                      onChange={(e) => setAppForm({...appForm, fullName: e.target.value})}
                      placeholder="Nguyen Van A"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-700">{language === 'vi' ? "Email *" : "Email *"}</label>
                      <input 
                        required
                        type="email"
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-industrial-blue-600 outline-none"
                        value={appForm.email}
                        onChange={(e) => setAppForm({...appForm, email: e.target.value})}
                        placeholder="a@gmail.com"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-gray-700">{language === 'vi' ? "Số điện thoại *" : "Phone number *"}</label>
                      <input 
                        required
                        type="tel"
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-industrial-blue-600 outline-none"
                        value={appForm.phoneNumber}
                        onChange={(e) => setAppForm({...appForm, phoneNumber: e.target.value})}
                        placeholder="+84..."
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 block">{language === 'vi' ? "Hồ sơ ứng tuyển (.pdf, .docx)" : "CV / Resume"}</label>
                    <div className="border border-dashed border-gray-300 p-4 rounded text-center hover:bg-gray-50 transition-colors relative cursor-pointer">
                      <input 
                        type="file" 
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFileName(file.name);
                          }
                        }}
                      />
                      <Upload className="h-6 w-6 text-gray-400 mx-auto mb-2" />
                      <span className="text-xs text-gray-650 font-semibold block">
                        {fileName ? fileName : (language === 'vi' ? "Kéo thả hoặc nhấp để chọn tệp tin" : "Drag & drop or Click to choose file")}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700">{language === 'vi' ? "Lời nhắn" : "Message / Cover letter"}</label>
                    <textarea 
                      rows={2}
                      className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:border-industrial-blue-600 outline-none resize-none"
                      value={appForm.message}
                      onChange={(e) => setAppForm({...appForm, message: e.target.value})}
                      placeholder={language === 'vi' ? "Giới thiệu ngắn gọn kinh nghiệm..." : "Briefly mention your outstanding skills..."}
                    />
                  </div>

                  <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
                    <button 
                      type="button"
                      onClick={() => setSelectedJob(null)}
                      className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 rounded text-xs font-semibold whitespace-nowrap"
                    >
                      {language === 'vi' ? "Huỷ bỏ" : "Cancel"}
                    </button>
                    <button 
                      type="submit"
                      disabled={appLoading}
                      className="px-6 py-2 bg-industrial-blue-900 hover:bg-industrial-blue-800 text-white rounded text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap"
                    >
                      {appLoading && <div className="h-3.5 w-3.5 border-2 border-white/60 border-t-white rounded-full animate-spin" />}
                      {language === 'vi' ? "Gửi Đơn Ứng Tuyển" : "Submit Application"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
