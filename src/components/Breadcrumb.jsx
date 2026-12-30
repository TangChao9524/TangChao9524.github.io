import { Link } from 'react-router-dom'

export default function Breadcrumb({ category, project }) {
  return (
    <nav className="breadcrumb" aria-label="面包屑">
      <Link to="/work">作品</Link>
      <i aria-hidden="true">/</i>
      <Link to={`/work/${category.slug}`}>{category.name}</Link>
      <i aria-hidden="true">/</i>
      <span>{project.title}</span>
    </nav>
  )
}
