import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useNextGlobal } from '..'
import CONFIG from '../config'
import DarkModeButton from './DarkModeButton'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'

const DesktopTopNav = props => {
  const { customNav, customMenu, postCount } = props
  const { locale } = useGlobal()
  const nextGlobal = useNextGlobal()
  const searchModal = nextGlobal?.searchModal
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const nav = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const dismiss = e => {
      if (!nav.current?.contains(e.target)) close()
    }
    const escape = e => {
      if (e.key === 'Escape') {
        close()
        toggle.current?.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    router.events.on('routeChangeStart', close)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
      router.events.off('routeChangeStart', close)
    }
  }, [open, router.events])

  const archiveSlot = (
    <span className='ml-1 bg-gray-600 rounded text-gray-100 px-1 text-xs'>
      {postCount}
    </span>
  )

  const defaultLinks = [
    { id: 1, icon: 'fas fa-home', name: locale.NAV.INDEX, href: '/', show: true },
    {
      id: 2,
      icon: 'fas fa-th',
      name: locale.COMMON.CATEGORY,
      href: '/category',
      show: siteConfig('NEXT_MENU_CATEGORY', null, CONFIG)
    },
    {
      id: 3,
      icon: 'fas fa-tag',
      name: locale.COMMON.TAGS,
      href: '/tag',
      show: siteConfig('NEXT_MENU_TAG', null, CONFIG)
    },
    {
      id: 4,
      icon: 'fas fa-archive',
      name: locale.NAV.ARCHIVE,
      href: '/archive',
      slot: archiveSlot,
      show: siteConfig('NEXT_MENU_ARCHIVE', null, CONFIG)
    }
  ]

  let links = defaultLinks
  if (customNav) links = defaultLinks.concat(customNav)
  if (siteConfig('CUSTOM_MENU')) links = customMenu

  const showSearch = () => {
    setOpen(false)
    if (siteConfig('ALGOLIA_APP_ID')) {
      searchModal?.current?.openSearch()
    } else {
      router.push('/search')
    }
  }

  return (
    <nav ref={nav} aria-label='主导航' className='flex flex-nowrap fixed top-0 left-0 right-0 z-50 w-full bg-gray-900 text-white items-center pl-4 pr-1 lg:px-6 h-12 shadow-md'>
      <SmartLink
        href='/'
        onClick={() => setOpen(false)}
        className='font-serif text-lg lg:text-base font-semibold text-white hover:text-gray-300 transition-colors truncate mr-auto lg:mr-8 lg:shrink-0'>
        {siteConfig('TITLE')}
      </SmartLink>

      <ul className='hidden lg:flex items-center gap-1 flex-1 min-w-0 overflow-x-auto whitespace-nowrap'>
        {links?.map((link, idx) =>
          link?.show ? (
            <li key={idx}>
              <SmartLink
                href={link.href}
                className='flex items-center gap-1.5 px-3 py-1 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded transition-colors'>
                <i className={`${link.icon} text-xs`} />
                {link.name}
                {link.slot}
              </SmartLink>
            </li>
          ) : null
        )}
      </ul>

      <div className='flex shrink-0 items-center text-gray-100 lg:text-gray-300'>
        <button
          type='button'
          aria-label='搜索'
          onClick={showSearch}
          className='grid place-items-center w-11 h-11 lg:w-8 hover:bg-white/10 rounded'>
          <svg width='19' height='19' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
            <circle cx='10.5' cy='10.5' r='7.5' />
            <path d='M16 16l5 5' />
          </svg>
        </button>
        <DarkModeButton compact />
        <button type='button' ref={toggle} className='grid place-items-center lg:hidden w-11 h-11'
          aria-label={open ? '关闭菜单' : '打开菜单'} aria-expanded={open}
          aria-controls='next-mobile-links' onClick={() => setOpen(!open)}>
          <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' aria-hidden='true'>
            <path d={open ? 'M5 5l14 14M19 5L5 19' : 'M3 5h18M3 12h18M3 19h18'} />
          </svg>
        </button>
      </div>
      <ul id='next-mobile-links' hidden={!open}
        className='lg:hidden absolute top-full inset-x-0 py-2 px-3 bg-gray-900 border-t border-white/10 shadow-xl overflow-y-auto overscroll-contain max-h-[calc(100vh-3rem)]'>
        {links?.filter(link => link?.show)
          .flatMap(link => [link, ...(link.subMenus || [])])
          .filter(link => link.show && link.href && link.href !== '/search')
          .map(link => (
            <li key={link.id || link.href}>
              <SmartLink href={link.href} onClick={() => setOpen(false)}
                className='flex items-center gap-3 px-2 min-h-[44px] text-base text-gray-100 hover:bg-white/10 rounded'>
                <i className={`${link.icon || 'far fa-circle'} w-5 text-center text-sm text-gray-400`} aria-hidden='true' />
                {link.name}
                {link.slot}
              </SmartLink>
            </li>
          ))}
      </ul>
    </nav>
  )
}

export default DesktopTopNav
