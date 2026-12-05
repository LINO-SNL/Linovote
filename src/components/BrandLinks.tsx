import React, { useState } from 'react';
import { Language } from '../types/voting';

const IMG = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/';

// To change a link, logo or the tile colour behind a logo, edit this list only.
const BRANDS = [
  {
    href: 'https://holy-spirit-eg.blogspot.com/',
    logo: IMG + 'AVvXsEj7DOo-5yP1ZrkVRMhQy6Xr_NwcWQ6ypakGAebnXBJQE3jSaMK5Tx7_uPsV0ipZWqxRg1az7Uc0LHtlKJ-c9pDAsdnnnhOStowuNw5xLEIPJa6cmahTVo5ileG8al3ecTlc8hcObCJodo13reOaIlX3St6fz70YWI95p5BTI0YIUdNZtIwNtpLHrBf0DGw/s1200/holy-spirit-N-logo%203.png',
    tile: 'bg-white',
    name: 'Holy Spirit',
    ar: 'الموقع الأساسي',
    en: 'Main website',
  },
  {
    href: 'https://www.facebook.com/HOLYSPIRIT.EG/',
    logo: IMG + 'AVvXsEhqJr-I-i4ASTy8px2HKyMSSDSYbrfiPwIj1c3GAUyrYwkGSHyYsrQfhJM8nB54jvcOOut2f5zACC3C7iLshsI7HkFGAxRjxLmg_50D7CE56V3VQR_MabuhKURH6cAcwSGs7OR5Xb_2hO6v4KnV7_Fm8mdc-SxZPXqSpjgM4yLvG0ph4EQyO1akQcDftVM/s400/%D8%B4%D8%B9%D8%A7%D8%B1%20%D8%B1%D9%88%D8%AD%20%D8%A7%D9%84%D9%82%D8%AF%D8%B3%20%D8%A7%D9%84%D9%84%D8%A7%D9%85%D8%B9%20%D9%88%D8%A7%D9%84%D8%B9%D8%B5%D9%81%D9%88%D8%B1%20%D8%A7%D9%84%D8%A3%D8%A8%D9%8A%D8%B6.png',
    tile: 'bg-slate-800',
    name: 'Holy Spirit',
    ar: 'صفحتنا على فيسبوك',
    en: 'Facebook page',
  },
  {
    href: 'https://fb.me/lino4print',
    logo: IMG + 'AVvXsEjKXnGsESHEhWZBqs6NV8izCzUq69N3Av7OBqaqbRh7XnL90ADGMUsz3jcBvWBFMPpLmG7bZtMQq8SOGDdRREFIFdEuref1S_SakUBb5_HsPBgTDoKkSZA61fHNceL3U0x-W0EYiGXdsxOuhy_gCnOsdSEbown6VJfvzwT8rCIo9mCGR7xCaHHakyDTv-A/s400/Lino.png',
    tile: 'bg-white',
    name: 'Lino4Print',
    ar: 'تنفيذ العمل وحقوق النشر',
    en: 'Built by & copyright',
  },
  {
    href: 'https://www.facebook.com/HIMA.SNL',
    logo: '',
    tile: 'bg-indigo-700',
    name: 'ʜɪᴍᴀ sɴʟ',
    ar: 'الحساب الشخصي',
    en: 'Personal profile',
  },
];

function Logo({ src, name, tile }: { src: string; name: string; tile: string }) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(src) && !failed;
  return (
    <span
      className={`w-20 h-14 shrink-0 flex items-center justify-center overflow-hidden rounded-lg border border-slate-200 ${
        showImage ? tile : 'bg-indigo-700'
      }`}
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-contain p-1"
        />
      ) : (
        <span className="text-xl font-bold text-white">{src ? name[0] : 'HS'}</span>
      )}
    </span>
  );
}

export function BrandLinks({ lang, dark = false }: { lang: Language; dark?: boolean }) {
  return (
    <div className="w-full space-y-3">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {BRANDS.map((b) => (
          <li key={b.href}>
            <a
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`h-full flex items-center gap-3 p-3 rounded-xl border transition hover:-translate-y-0.5 hover:border-indigo-400 ${
                dark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 hover:shadow-md'
              }`}
            >
              <Logo src={b.logo} name={b.name} tile={b.tile} />
              <span className="min-w-0">
                <bdi className={`block text-sm font-bold truncate ${dark ? 'text-white' : 'text-slate-900'}`}>
                  {b.name}
                </bdi>
                <span className={`block text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'ar' ? b.ar : b.en}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className={`text-center text-xs ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
        © {new Date().getFullYear()} Linovote ·{' '}
        <a href="https://fb.me/lino4print" target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
          Lino4Print
        </a>{' '}
        · {lang === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}
      </p>
    </div>
  );
}
