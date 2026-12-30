/* eslint-disable react/no-unknown-property */
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return (
    <style jsx global>{`
      /* 底色 */
      body {
        background-color: #ffffff;
        background-image: none;
        padding-top: 48px;
      }
      .dark body {
        background-color: #111;
        background-image: none;
      }

      @media (max-width: 959px) {
        body {
          padding-top: 44px;
        }
        #theme-next .next-header {
          height: 44px;
          transition: transform 180ms ease-out;
        }
        #theme-next .next-header[data-hidden='true']:not(:has(:focus-visible)) {
          transform: translateY(-110%);
        }
        #theme-next #next-mobile-links {
          width: min(292px, calc(100vw - 24px));
          max-height: calc(100dvh - 64px);
          font-family: system-ui, sans-serif;
        }
        #theme-next #container-inner:has(#posts-wrapper) {
          background: #f1f4f8;
          display: flow-root;
        }
        .dark #theme-next #container-inner:has(#posts-wrapper) {
          background: #080c11;
        }
        #theme-next #posts-wrapper {
          padding: 12px;
          gap: 12px;
        }
        #theme-next #posts-wrapper > div {
          margin-top: 0;
        }
        #theme-next #posts-wrapper [data-aos] {
          opacity: 1;
          transform: none;
          pointer-events: auto;
          transition: none;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        #theme-next .next-header {
          transition: none;
        }
      }

      /* 菜单下划线动画 */
      #theme-next .menu-link {
        text-decoration: none;
        background-image: linear-gradient(#4e80ee, #4e80ee);
        background-repeat: no-repeat;
        background-position: bottom center;
        background-size: 0 2px;
        transition: background-size 100ms ease-in-out;
      }
      #theme-next .menu-link:hover {
        background-size: 100% 2px;
        color: #4e80ee;
      }
    `}</style>
  )
}

export { Style }
