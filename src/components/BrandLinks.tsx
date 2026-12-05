import React, { useState } from 'react';
import { Language } from '../types/voting';

const IMG = 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/';

// To change a link or logo, edit this list only.
const BRANDS = [
  {
    href: 'https://holy-spirit-eg.blogspot.com/',
    logo: IMG + 'AVvXsEj7DOo-5yP1ZrkVRMhQy6Xr_NwcWQ6ypakGAebnXBJQE3jSaMK5Tx7_uPsV0ipZWqxRg1az7Uc0LHtlKJ-c9pDAsdnnnhOStowuNw5xLEIPJa6cmahTVo5ileG8al3ecTlc8hcObCJodo13reOaIlX3St6fz70YWI95p5BTI0YIUdNZtIwNtpLHrBf0DGw/s1200/holy-spirit-N-logo%203.png',
    name: 'Holy Spirit',
  },
  {
    href: 'https://www.facebook.com/HOLYSPIRIT.EG/',
    logo: IMG + 'AVvXsEhqJr-I-i4ASTy8px2HKyMSSDSYbrfiPwIj1c3GAUyrYwkGSHyYsrQfhJM8nB54jvcOOut2f5zACC3C7iLshsI7HkFGAxRjxLmg_50D7CE56V3VQR_MabuhKURH6cAcwSGs7OR5Xb_2hO6v4KnV7_Fm8mdc-SxZPXqSpjgM4yLvG0ph4EQyO1akQcDftVM/s400/%D8%B4%D8%B9%D8%A7%D8%B1%20%D8%B1%D9%88%D8%AD%20%D8%A7%D9%84%D9%82%D8%AF%D8%B3%20%D8%A7%D9%84%D9%84%D8%A7%D9%85%D8%B9%20%D9%88%D8%A7%D9%84%D8%B9%D8%B5%D9%81%D9%88%D8%B1%20%D8%A7%D9%84%D8%A3%D8%A8%D9%8A%D8%B6.png',
    name: 'Holy Spirit',
  },
  {
    href: 'https://fb.me/lino4print',
    logo: IMG + 'AVvXsEjKXnGsESHEhWZBqs6NV8izCzUq69N3Av7OBqaqbRh7XnL90ADGMUsz3jcBvWBFMPpLmG7bZtMQq8SOGDdRREFIFdEuref1S_SakUBb5_HsPBgTDoKkSZA61fHNceL3U0x-W0EYiGXdsxOuhy_gCnOsdSEbown6VJfvzwT8rCIo9mCGR7xCaHHakyDTv-A/s400/Lino.png',
    name: 'Lino4Print',
  },
  {
    href: 'https://www.facebook.com/HIMA.SNL',
    logo: '',
    name: 'ʜɪᴍᴀ sɴʟ',
  },
];

function BrandImage({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span className="text-sm font-bold">{name}</span>;
  return (
    <img
      src={src}
      alt={name}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-14 w-auto max-w-[150px] object-contain drop-shadow-md"
    />
  );
}

export function BrandLinks({ lang, dark = false }: { lang: Language; dark?: boolean }) {
  return (
    <div className="w-full space-y-4">
      <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
        {BRANDS.map((b) => (
          <li key={b.href}>
            <a
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              title={b.name}
              className="inline-flex items-center transition-transform hover:scale-105"
            >
              {b.logo ? (
                <BrandImage src={b.logo} name={b.name} />
              ) : (
                <bdi className="text-lg font-bold text-red-600 underline underline-offset-4 decoration-2">
                  {b.name}
                </bdi>
              )}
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
