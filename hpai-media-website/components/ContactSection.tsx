import React from 'react';

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 sm:py-32 bg-black bg-opacity-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Sẵn Sàng Bắt Đầu?</h2>
          <p className="mt-4 text-lg text-gray-400">
            Hãy liên hệ với chúng tôi ngay hôm nay để biến ý tưởng của bạn thành hiện thực và đưa doanh nghiệp lên một tầm cao mới.
          </p>
          <div className="mt-10">
            <a
              href="mailto:support@hpaimedia.com"
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-full transition-transform transform hover:scale-105 duration-300 ease-in-out glow-shadow"
            >
              Gửi Yêu Cầu Tư Vấn
            </a>
          </div>
        </div>
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center text-gray-300">
            <div className="glass-effect p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">Địa Chỉ Văn Phòng</h3>
                <p>Tầng 10, Toà nhà ABC, 123 Đường XYZ, Quận 1, TP. Hồ Chí Minh</p>
            </div>
            <div className="glass-effect p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">Thông Tin Liên Hệ</h3>
                <p>Email: support@hpaimedia.com</p>
                <p>Hotline: 0987 654 321</p>
            </div>
            <div className="glass-effect p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">Giờ Làm Việc</h3>
                <p>Thứ Hai - Thứ Sáu</p>
                <p>9:00 - 18:00</p>
            </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;