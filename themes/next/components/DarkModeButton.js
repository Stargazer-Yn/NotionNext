import { useGlobal } from '@/lib/global'
import { saveDarkModeToLocalStorage } from '@/themes/theme'

const DarkModeButton = ({ compact = false, labelled = false }) => {
  const { isDarkMode, updateDarkMode } = useGlobal()
  // 用户手动设置主题
  const handleChangeDarkMode = () => {
    const newStatus = !isDarkMode
    saveDarkModeToLocalStorage(newStatus)
    updateDarkMode(newStatus)
    const htmlElement = document.getElementsByTagName('html')[0]
    htmlElement.classList?.remove(newStatus ? 'light' : 'dark')
    htmlElement.classList?.add(newStatus ? 'dark' : 'light')
  }

  return (
    <button
      type='button'
      onClick={handleChangeDarkMode}
      aria-label={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}
      className={
        labelled
          ? 'flex gap-2 items-center justify-center min-h-[44px]'
          : compact
            ? 'grid place-items-center w-11 h-11 lg:w-8 hover:bg-white/10 rounded'
            : 'z-10 duration-200 text-xs cursor-pointer py-1.5 px-1'
      }
    >
      <i
        aria-hidden='true'
        className={`hover:scale-125 transform duration-200 fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}
      />
      {labelled && (isDarkMode ? '浅色' : '深色')}
    </button>
  )
}
export default DarkModeButton
