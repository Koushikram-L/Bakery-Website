import React from 'react'

export function WheatIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 32 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 21V4M16 14C13 13 11 10.5 11.5 8C14 8.5 16 10.5 16 14ZM16 14C19 13 21 10.5 20.5 8C18 8.5 16 10.5 16 14ZM16 19C12.5 18 10 15.8 10.5 13C13.5 13.5 15.6 15.8 16 19ZM16 19C19.5 18 22 15.8 21.5 13C18.5 13.5 16.4 15.8 16 19ZM16 9C14.3 7.5 14 5 16 3C18 5 17.7 7.5 16 9Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function BrandLogo({ light = false, showEst = false, size = 'md' }) {
  const mainColor = light ? 'text-[#FFF4EB]' : 'text-[#3B1E11]'
  const accentColor = light ? 'text-[#E7B58C]' : 'text-[#C08256]'
  const subColor = light ? 'text-[#E7CBB5]' : 'text-[#6C4736]'
  const scriptSize = size === 'lg' ? 'text-[34px]' : 'text-[27px]'

  return (
    <span className="inline-flex flex-col items-center leading-none select-none">
      <WheatIcon className={`w-6 h-4 -mb-1.5 ${accentColor}`} />
      <span
        className={`${scriptSize} font-bold tracking-normal ${mainColor}`}
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Hitchin
      </span>
      <span className={`text-[9px] font-semibold tracking-[0.28em] uppercase -mt-0.5 ${subColor}`}>
        BAKERY
      </span>
      {showEst && (
        <span className={`text-[8px] tracking-[0.24em] uppercase mt-1 opacity-75 ${subColor}`}>
          EST. 1985
        </span>
      )}
    </span>
  )
}

export function Sparkle({ className = 'w-5 h-5 text-[#C08256]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0C12.6 6.8 17.2 11.4 24 12C17.2 12.6 12.6 17.2 12 24C11.4 17.2 6.8 12.6 0 12C6.8 11.4 11.4 6.8 12 0Z" />
    </svg>
  )
}
