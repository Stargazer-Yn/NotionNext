import { useGlobal } from '@/lib/global'
import dynamic from 'next/dynamic'

const NotionPage = dynamic(() => import('@/components/NotionPage'))

const Announcement = ({ post, compact = false }) => {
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
    <div id={compact ? 'mobile-announcement-content' : 'announcement-content'}>
      <NotionPage post={post} className='text-center' />
    </div>
  )
  if (compact) return content
  return (
    <>
      <div className='pb-1 px-2'>{label}</div>
      {content}
    </>
  )
}
export default Announcement
