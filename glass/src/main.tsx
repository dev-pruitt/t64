import { createRoot } from 'react-dom/client'
import './glass.css'
import { GlassButton } from '@/components/liquid-glass/glass-button'

const ORANGE = 'bg-[#ec5c39] text-white'

function glassify(anchor: HTMLAnchorElement, opts: { size: 'lg' | 'xl'; tinted: boolean }) {
  const host = document.createElement('span')
  host.className = 'glass-host'
  anchor.replaceWith(host)
  const label = anchor.textContent ?? ''
  const href = anchor.getAttribute('href') ?? '#'
  createRoot(host).render(
    <GlassButton
      asChild
      size={opts.size}
      material={opts.tinted ? 'tinted' : 'clear'}
      className={opts.tinted ? ORANGE : ''}
    >
      <a href={href}>{label}</a>
    </GlassButton>,
  )
}

function mount() {
  document.querySelectorAll<HTMLAnchorElement>('a.glass-cta').forEach((a) =>
    glassify(a, { size: 'lg', tinted: true }),
  )
  document.querySelectorAll<HTMLAnchorElement>('.home-hero-actions a').forEach((a, i) =>
    glassify(a, { size: 'xl', tinted: i === 3 }),
  )
  document.documentElement.classList.add('glass-ready')
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount)
else mount()
