import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { PageId, Language } from '../types';
import Logo from './Logo';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  language: Language;
}

export default function Footer({ setCurrentPage, language }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="app-footer" className="bg-industrial-blue-900 border-t border-white/5 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Info */}
          <div className="lg:col-span-5 space-y-6">
            <div 
              onClick={() => handleNavClick('home')}
              className="cursor-pointer group inline-block"
            >
              <Logo size="md" light={true} />
            </div>

            <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-sm">
              {language === 'vi' ? (
                "Công ty Cổ phần Đầu tư và Sản xuất Hoàng Long là sự lựa chọn số 1 về hợp tác sản xuất công nghiệp, cho thuê cơ sở hạ tầng khu công nghiệp hiện đại và kết nối logistics bền vững vùng Kinh tế Bắc Bộ."
              ) : (
                "Hoang Long Investment & Production JSC is the premier choice for state-of-the-art technological collaborations, modern factories warehouse leasing, and logistics connections."
              )}
            </p>

            <div className="space-y-3 font-sans text-xs text-gray-400">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-brand-gold shrink-0" />
                <span>Lô số CN04 - ô 19, cụm công nghiệp Phạm Ngũ Lão - Nghĩa Dân, xã Nghĩa Dân, huyên Kim Động, tỉnh Hưng Yên, Việt Nam</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-brand-gold shrink-0" />
                <span>contact@hoanglongjsc.com.vn</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-brand-gold shrink-0" />
                <span>+84 (0) 913 519 831</span>
              </div>
            </div>
          </div>

          {/* Column 2: Projects & Infrastructure */}
          <div className="col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-sm tracking-widest text-brand-gold uppercase">
              {language === 'vi' ? "Hạ tầng kho" : "Footprint"}
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-gray-400">
              <li>
                <button 
                  onClick={() => handleNavClick('projects')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Kho tiêu chuẩn Hưng Yên" : "Standard Warehouses"}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('projects')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Hệ thống giám sát 24/7" : "24/7 Security Patrols"}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('projects')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Hệ thống PCCC tự động" : "PCCC Automation"}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('home')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Vị trí địa kinh tế" : "Strategic Geo-Location"}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Transparent Quotations */}
          <div className="col-span-2 space-y-4">
            <h4 className="font-sans font-bold text-sm tracking-widest text-brand-gold uppercase">
              {language === 'vi' ? "Báo giá dứt điểm" : "Quotations"}
            </h4>
            <ul className="space-y-2.5 font-sans text-xs text-gray-400">
              <li>
                <button 
                  onClick={() => handleNavClick('pricing')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Dự toán chi phí thuê" : "Lease Estimator"}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('pricing')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Báo giá tầng 1 (Nặng)" : "Floor 1 Pricing"}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavClick('pricing')}
                  className="hover:text-white transition-colors"
                >
                  {language === 'vi' ? "Báo giá tầng 2 (Nhẹ)" : "Floor 2 Pricing"}
                </button>
              </li>
              <li>
                <button 
                  onClick={() => {
                    const contactSection = document.getElementById('contact-form-section');
                    if (contactSection) {
                      contactSection.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      handleNavClick('projects');
                      setTimeout(() => {
                        document.getElementById('contact-form-section')?.scrollIntoView({ behavior: 'smooth' });
                      }, 100);
                    }
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  {language === 'vi' ? "Gửi Yêu Cầu Tư Vấn" : "Inquiry Form Submission"}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Quality Standard */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans font-bold text-sm tracking-widest text-brand-gold uppercase">
              {language === 'vi' ? "Tiêu chuẩn kỹ thuật" : "Standard compliance"}
            </h4>
            <div className="space-y-3 font-sans text-xs text-gray-400">
              <p>ISO 9001:2015 // Quality Management</p>
              <p>ISO 14001:2015 // Environmental Standards</p>
              <div className="pt-2 flex gap-2">
                <div className="px-2 py-1 bg-white/5 border border-white/10 rounded font-mono text-[9px]">VIETNAM QUALITY</div>
                <div className="px-2 py-1 bg-white/5 border border-white/10 rounded font-mono text-[9px]">SOCIALLY RESPONSIBLE</div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line with strict compliance attributes */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-gray-500">
          <span>&copy; {currentYear} HOANG LONG INVEST & PROD. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-4">
            <span className="hover:text-gray-350 cursor-pointer">Terms of Use</span>
            <span>&bull;</span>
            <span className="hover:text-gray-350 cursor-pointer">Privacy Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
