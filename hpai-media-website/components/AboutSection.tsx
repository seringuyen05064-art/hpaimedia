
import React from 'react';
import { COMPANY_STATS } from '../constants';

const InfoRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col sm:flex-row py-3 border-b border-white/10">
    <dt className="sm:w-1/3 font-semibold text-indigo-400">{label}</dt>
    <dd className="sm:w-2/3 text-gray-300">{value}</dd>
  </div>
);

const AboutContactSection: React.FC = () => {
  return (
    <section id="about-contact" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Us Part */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Về HPAI MEDIA</h2>
          <p className="mt-4 text-lg text-gray-400">Đơn vị tiên phong trong lĩnh vực công nghệ và sáng tạo</p>
          <div className="mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded"></div>
        </div>
        
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="Không gian làm việc công nghệ cao" className="rounded-lg shadow-2xl glow-shadow" />
          </div>
          <div className="text-gray-300 text-base leading-relaxed order-1 md:order-2">
            <h3 className="text-2xl font-bold text-indigo-400 mb-3">Sứ Mệnh Của Chúng Tôi</h3>
            <p className="mb-6">
              Tại HPAI MEDIA, sứ mệnh của chúng tôi là đồng hành cùng các doanh nghiệp, cung cấp những giải pháp đột phá từ Trí tuệ nhân tạo, phát triển phần mềm, đến các chiến lược marketing số hiệu quả, giúp khách hàng khẳng định vị thế và phát triển bền vững.
            </p>
            <h3 className="text-2xl font-bold text-indigo-400 mb-3">Tầm Nhìn & Giá Trị Cốt Lõi</h3>
            <p>
              Chúng tôi không ngừng đổi mới để trở thành đối tác công nghệ đáng tin cậy hàng đầu, mang lại những sản phẩm và dịch vụ chất lượng cao nhất dựa trên các giá trị: <span className="font-semibold text-white">Sáng tạo - Hiệu quả - Tận tâm.</span>
            </p>
          </div>
        </div>

        <div className="mt-24">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center max-w-4xl mx-auto">
                {COMPANY_STATS.map((stat, index) => (
                    <div key={index} className="glass-effect p-6 rounded-xl">
                        <p className="text-4xl font-bold text-indigo-400">{stat.value}</p>
                        <p className="mt-2 text-sm text-gray-300 uppercase tracking-wider">{stat.label}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Legal & Contact Info Part */}
        <div className="mt-24 max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">Thông Tin Pháp Lý & Liên Hệ</h2>
                 <div className="mt-4 w-24 h-1 bg-indigo-500 mx-auto rounded"></div>
            </div>
            <div className="glass-effect rounded-xl p-8">
                <dl>
                    <InfoRow label="Tên công ty" value="CÔNG TY TNHH CÔNG NGHỆ H-PAI MEDIA" />
                    <InfoRow label="Tên tiếng Anh" value="H-PAI MEDIA TECHNOLOGY COMPANY LIMITED" />
                    <InfoRow label="Mã số thuế" value="0318917863" />
                    <InfoRow label="Người đại diện" value="Nguyễn Huy Phúc — Giám đốc" />
                    <InfoRow label="Địa chỉ trụ sở" value="66 Võ Văn Hát, Phường Long Trường, Thành phố Thủ Đức, TP. Hồ Chí Minh, Việt Nam" />
                    <InfoRow label="Email" value="seringuyen0506@gmail.com" />
                    <InfoRow label="Số điện thoại" value="0584 375 253" />
                    <InfoRow label="Website" value="hpaimedia.sbs" />
                    <InfoRow label="Ngành chính" value="6209 — Hoạt động dịch vụ công nghệ thông tin và dịch vụ khác liên quan đến máy vi tính" />
                </dl>
                 <div className="mt-8 text-center">
                    <a
                      href="https://zalo.me/0584375253"
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-full transition-transform transform hover:scale-105 duration-300 ease-in-out glow-shadow"
                    >
                      Gửi Yêu Cầu Tư Vấn
                    </a>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContactSection;