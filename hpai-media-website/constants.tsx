import React from 'react';
// FIX: Import the 'Project' type to resolve missing type error.
import { Service, Project } from './types';

export const NAV_LINKS = [
  { name: 'Trang Chủ', href: '#home' },
  { name: 'Dịch Vụ', href: '#services' },
  { name: 'Giới Thiệu & Liên Hệ', href: '#about-contact' },
];

export const SERVICES_DATA: Service[] = [
  {
    icon: <CodeIcon />,
    title: 'Phát Triển & Xuất Bản Phần Mềm',
    description: 'Lập trình, phát triển và xuất bản phần mềm, ứng dụng web, và các công cụ được tùy chỉnh theo yêu cầu của doanh nghiệp (Mã ngành: 6201, 5820).',
  },
  {
    icon: <BotIcon />,
    title: 'Tư Vấn & Dịch Vụ CNTT',
    description: 'Cung cấp dịch vụ tư vấn máy tính, quản trị hệ thống và các dịch vụ công nghệ thông tin khác liên quan đến máy vi tính (Mã ngành: 6202, 6209).',
  },
  {
    icon: <VideoIcon />,
    title: 'Sản Xuất Nội Dung Số',
    description: 'Thực hiện hoạt động hậu kỳ phim ảnh, video, phát hành và sản xuất các sản phẩm nghe nhìn chuyên nghiệp theo quy định (Mã ngành: 5912, 5913).',
  },
   {
    icon: <PlatformIcon />,
    title: 'Cổng Thông Tin & Website',
    description: 'Thiết kế, xây dựng Cổng thông tin, website doanh nghiệp, và các nền tảng thương mại điện tử theo quy định (Mã ngành: 6312).',
  },
  {
    icon: <SocialIcon />,
    title: 'Quảng Cáo & Marketing',
    description: 'Cung cấp dịch vụ quảng cáo, marketing, nghiên cứu thị trường và tổ chức các hoạt động xúc tiến thương mại hiệu quả (Mã ngành: 7310, 7320, 8230).',
  },
  {
    icon: <DesignIcon />,
    title: 'Tư Vấn Quản Lý',
    description: 'Hoạt động tư vấn quản lý, giúp doanh nghiệp tối ưu hóa vận hành và chiến lược phát triển (Không bao gồm tư vấn pháp luật/tài chính - Mã ngành: 7020).',
  },
];

// FIX: Add missing 'PROJECTS_DATA' to resolve import error in PortfolioSection.tsx.
export const PROJECTS_DATA: Project[] = [
  {
    image: 'https://picsum.photos/seed/project1/400/300',
    title: 'Hệ Thống Quản Lý Doanh Nghiệp',
    category: 'Phần Mềm',
    description: 'Giải pháp ERP tùy chỉnh giúp tối ưu hóa quy trình vận hành, quản lý nhân sự và tài chính cho doanh nghiệp vừa và nhỏ.',
  },
  {
    image: 'https://picsum.photos/seed/project2/400/300',
    title: 'Website Thương Mại Điện Tử',
    category: 'Web Development',
    description: 'Xây dựng nền tảng E-commerce hiện đại, tích hợp thanh toán và quản lý đơn hàng thông minh, mang lại trải nghiệm mua sắm tuyệt vời.',
  },
  {
    image: 'https://picsum.photos/seed/project3/400/300',
    title: 'Chiến Dịch Marketing Số',
    category: 'Marketing',
    description: 'Triển khai chiến dịch quảng cáo đa kênh, sử dụng AI để phân tích và tối ưu hóa, tăng nhận diện thương hiệu và doanh thu.',
  },
];

export const COMPANY_STATS = [
    { value: '50+', label: 'Dự Án Hoàn Thành' },
    { value: '30+', label: 'Khách Hàng Hài Lòng' },
    { value: '15+', label: 'Chuyên Gia Công Nghệ' },
    { value: '99%', label: 'Tỷ Lệ Hài Lòng' },
];

// SVG Icons
function CodeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );
}

function BotIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
    </svg>
  );
}

function VideoIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
    </svg>
  );
}

function SocialIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function PlatformIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}
