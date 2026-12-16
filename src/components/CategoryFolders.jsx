import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FolderFloat from './FolderFloat'
import { categories, getProjectByCategory } from '../data/projects'

export default function CategoryFolders({ active, featuredOnly = false }) {
  const navigate = useNavigate()
  const [selected, setSelected] = useState(active || null)
  const [openSlug, setOpenSlug] = useState(null)

  useEffect(() => {
    setSelected(active || null)
    setOpenSlug(null)
  }, [active])

  const advanceFolder = (slug) => {
    if (selected !== slug) {
      setSelected(slug)
      setOpenSlug(null)
      return
    }
    if (openSlug !== slug) {
      setOpenSlug(slug)
      return
    }
    setOpenSlug(null)
    navigate(`/work/${slug}`)
  }

  return (
    <nav className="category-folders" aria-label="作品分类与项目">
      {categories.map((category) => {
        const list = getProjectByCategory(category.slug, { featuredOnly })
        const isSelected = selected === category.slug
        const isReceded = Boolean(selected) && !isSelected
        return (
          <FolderFloat
            key={category.slug}
            className={[
              active === category.slug ? 'is-active' : '',
              isSelected ? 'is-selected' : '',
              isReceded ? 'is-receded' : ''
            ]
              .filter(Boolean)
              .join(' ')}
            items={list.map((project) => ({ label: project.title, value: project.slug }))}
            label={category.name}
            sublabel={`${list.length} ${list.length === 1 ? 'PROJECT' : 'PROJECTS'}`}
            width={210}
            height={150}
            radius={18}
            spread={200}
            lift={30}
            tilt={8}
            trigger="click"
            open={openSlug === category.slug}
            closeOnSelect
            physics
            drift={0.4}
            folderColor="#101115"
            frontColor="#1a1b21"
            paperColor="#d8ff3e"
            itemColor="#f4f4ef"
            itemTextColor="#111114"
            labelColor="#d8ff3e"
            openDuration={480}
            stagger={42}
            bounce={0.28}
            hint="点击放大 · 再点展开项目 · 再点进入分类"
            onSelect={(value) => navigate(`/work/${category.slug}/${value}`)}
            onOpenChange={(nextOpen) => setOpenSlug(nextOpen ? category.slug : null)}
            onTriggerClick={() => advanceFolder(category.slug)}
          />
        )
      })}
    </nav>
  )
}
