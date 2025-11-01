
import React from 'react';

const SocialLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-indigo-400 transition-colors">
        {children}
    </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900/50 border-t border-white/10">
      <div className="container mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center text-gray-400">
        <div className="mb-6">
            <a href="#home" className="text-2xl font-bold text-white text-glow">
              HPAI<span className="text-indigo-400">MEDIA</span>
            </a>
            <p className="text-sm mt-2">
                Kiến tạo tương lai số.
            </p>
        </div>
        <div className="flex justify-center items-center space-x-6 mb-8">
            <SocialLink href="https://www.facebook.com/seringuyen0506/">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
            </SocialLink>
            <SocialLink href="https://zalo.me/0584375253">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 512 512"><path d="M399,32H113C70.693,32,32,70.693,32,113v286c0,42.307,34.693,77,77,77h290c39.307,0,71-31.693,71-71V113 C472,70.693,439.307,32,399,32z M275.5,232.5l-51-63.5c-4.667-5.833-13.167-5.833-17.833,0l-51,63.5 c-4.667,5.833-1.333,14.333,6.833,14.333H268.667C276.833,246.833,280.167,238.333,275.5,232.5z"/></svg>
            </SocialLink>
            <SocialLink href="https://t.me/seringuyen0506">
                 <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-1.37.2-1.61L21.2 4.16c.74-.29 1.4-.88 1.4 0-.17.93-.44 3.39-1.01 7.33-.21 1.43-.88 1.9-1.74 1.93l-4.4.16-1.02 4.04c-.13.56-.53.71-1 .44l-3.36-2.3z"/></svg>
            </SocialLink>
        </div>
        <div className="text-sm space-y-1">
            <p>
              &copy; {new Date().getFullYear()} CÔNG TY TNHH CÔNG NGHỆ H-PAI MEDIA. All rights reserved.
            </p>
            <p>MST: 0318917863</p>
            <p>Địa chỉ: 66 Võ Văn Hát, Phường Long Trường, Thành phố Thủ Đức, TP. Hồ Chí Minh, Việt Nam</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;