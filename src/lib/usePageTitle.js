import { useEffect } from 'react'

const BASE_TITLE = '郑俊潮 / Tang Chao — 视觉设计主管 · 品牌设计师 · AI 设计师'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — 郑俊潮 / Tang Chao` : BASE_TITLE
  }, [title])
}
