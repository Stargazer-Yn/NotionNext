import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'

const NotionPage = dynamic(() => import('@/components/NotionPage'))

const Announcement = ({ post, collapsible = false }) => {
  const { locale } = useGlobal()
  if (!post) {
    return <></>
  }
  const label = (
    <span className='text-sm text-gray-600 dark:text-gray-200'>
      <i className='mr-2 fas fa-bullhorn' aria-hidden='true' />
      {locale.COMMON.ANNOUNCEMENT}
    </span>
  )
  const content = (
    <div id={collapsible ? 'mobile-announcement-content' : 'announcement-content'}>
      <NotionPage post={post} className='text-center' />
    </div>
  )
  if (collapsible) {
    return (
      <details className='group'>
        <summary className='flex items-center justify-between min-h-[44px] px-3 list-none cursor-pointer'>
          {label}
          <svg className='text-gray-500 group-open:rotate-180' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
            <path d='M5 9l7 7 7-7' />
          </svg>
        </summary>
        {content}
      </details>
    )
  }
  return (
    <>
      <div className='pb-1 px-2'>{label}</div>
      {content}
    </>
  )
}
export default Announcement
