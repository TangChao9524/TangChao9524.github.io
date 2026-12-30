import { useEffect } from 'react'

const BASE_TITLE = '郑俊潮 / Tang Chao — 视觉设计主管 · 资深视觉设计师 · 产品视觉 × 产品品牌化 × 内容转化'

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — 郑俊潮 / Tang Chao` : BASE_TITLE
  }, [title])
}
