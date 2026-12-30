import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useNextGlobal } from '..'
import CONFIG from '../config'
import DarkModeButton from './DarkModeButton'
import Announcement from './Announcement'
import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/router'

const DesktopTopNav = props => {
  const { customNav, customMenu, postCount } = props
  const { locale } = useGlobal()
  const nextGlobal = useNextGlobal()
  const searchModal = nextGlobal?.searchModal
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [reading, setReading] = useState(false)
  const [showNotice, setShowNotice] = useState(false)
  const nav = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    setReading(false)
    if (!open) setShowNotice(false)
    if (open) return
    let anchor = window.scrollY
    const scroll = () => {
      const y = Math.max(0, window.scrollY)
      if (y < 48 || y < anchor - 8) setReading(false)
      else if (y > anchor + 12) setReading(true)
      else return
      anchor = y
    }
    window.addEventListener('scroll', scroll, { passive: true })
    return () => window.removeEventListener('scroll', scroll)
  }, [open, router.asPath])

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
    {
      id: 1,
      icon: 'fas fa-home',
      name: locale.NAV.INDEX,
      href: '/',
      show: true
    },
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

  const mobileLinks = (links || [])
    .filter(link => link?.show)
    .flatMap(link => [link, ...(link.subMenus || [])])
    .filter(
      link =>
        link?.show &&
        link.href &&
        !['/', '/search', '/archive'].includes(link.href)
    )
  const order = [
    '/painting',
    '/photography',
    '/design',
    '/category',
    '/tag',
    '/links'
  ]
  const rank = link =>
    order.includes(link.href) ? order.indexOf(link.href) : order.length
  const shortcuts = mobileLinks.sort((a, b) => rank(a) - rank(b))
  const icons = {
    '/painting': 'fas fa-palette',
    '/photography': 'fas fa-camera',
    '/design': 'fas fa-layer-group'
  }

  const showSearch = () => {
    setOpen(false)
    if (siteConfig('ALGOLIA_APP_ID')) {
      searchModal?.current?.openSearch()
    } else {
      router.push('/search')
    }
  }

  return (
    <nav
      ref={nav}
      aria-label='主导航'
      data-hidden={reading && !open}
      className='next-header flex flex-nowrap fixed top-0 left-0 right-0 z-50 w-full bg-gray-900 text-white items-center pl-4 pr-1 lg:px-6 h-12 shadow-md'
    >
      <SmartLink
        href='/'
        onClick={() => setOpen(false)}
        className='font-serif text-lg lg:text-base font-semibold text-white hover:text-gray-300 transition-colors truncate mr-auto lg:mr-8 lg:shrink-0'
      >
        {siteConfig('TITLE')}
      </SmartLink>

      <ul className='hidden lg:flex items-center gap-1 flex-1 min-w-0 overflow-x-auto whitespace-nowrap'>
        {links?.map((link, idx) =>
          link?.show ? (
            <li key={idx}>
              <SmartLink
                href={link.href}
                className='flex items-center gap-1.5 px-3 py-1 text-sm text-gray-300 hover:text-white hover:bg-white/10 rounded transition-colors'
              >
                <i className={`${link.icon} text-xs`} />
                {link.name}
                {link.slot}
              </SmartLink>
            </li>
          ) : null
        )}
      </ul>

      <div className='flex shrink-0 items-center text-gray-100 lg:text-gray-300'>
        <SmartLink
          href='/archive'
          className='grid place-items-center lg:hidden h-11 px-3 text-sm'
          onClick={() => setOpen(false)}
        >
          归档
        </SmartLink>
        <button
          type='button'
          aria-label='搜索'
          onClick={showSearch}
          className='grid place-items-center w-11 h-11 lg:w-8 hover:bg-white/10 rounded'
        >
          <svg
            width='19'
            height='19'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            aria-hidden='true'
          >
            <circle cx='10.5' cy='10.5' r='7.5' />
            <path d='M16 16l5 5' />
          </svg>
        </button>
        <div className='hidden lg:block'>
          <DarkModeButton compact />
        </div>
        <button
          type='button'
          ref={toggle}
          className='grid place-items-center lg:hidden w-11 h-11'
          aria-label={open ? '关闭菜单' : '打开菜单'}
          aria-expanded={open}
          aria-controls='next-mobile-links'
          onClick={() => setOpen(!open)}
        >
          <svg
            width='22'
            height='22'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            aria-hidden='true'
          >
            {open ? (
              <path d='M5 5l14 14M19 5L5 19' />
            ) : (
              <path strokeWidth='4' d='M4 12h.01M12 12h.01M20 12h.01' />
            )}
          </svg>
        </button>
      </div>
      <div
        id='next-mobile-links'
        hidden={!open}
        className='lg:hidden absolute top-full mt-2 right-3 p-2 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 text-sm rounded-2xl ring-1 ring-black/10 dark:ring-white/10 shadow-xl overflow-y-auto overscroll-contain'
      >
        <ul className='grid grid-cols-3'>
          {shortcuts.map(link => (
            <li key={link.id || link.href}>
              <SmartLink
                href={link.href}
                onClick={() => setOpen(false)}
                prefetch={false}
                className='flex items-center justify-center gap-1.5 px-1 min-h-[44px] hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg'
              >
                <i
                  className={`${icons[link.href] || link.icon || 'fas fa-link'} text-xs text-slate-500 dark:text-slate-400`}
                  aria-hidden='true'
                />
                {{ '/category': '分类', '/tag': '标签', '/links': '友链' }[
                  link.href
                ] || link.name}
              </SmartLink>
            </li>
          ))}
        </ul>
        <div className='grid grid-flow-col auto-cols-fr border-t border-gray-200 dark:border-white/10 mt-1 text-gray-500 dark:text-gray-300'>
          {props.notice && (
            <button
              type='button'
              aria-expanded={showNotice}
              onClick={() => setShowNotice(!showNotice)}
              className='min-h-[44px]'
            >
              <i className='fas fa-bullhorn text-xs mr-2' aria-hidden='true' />
              公告
            </button>
          )}
          <DarkModeButton labelled />
        </div>
        {showNotice && <Announcement post={props.notice} compact />}
      </div>
    </nav>
  )
}

export default DesktopTopNav
