import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SiteFooter from '../components/SiteFooter'
import usePageTitle from '../lib/usePageTitle'

export default function PageNotFound() {
  usePageTitle('页面不存在')

  return (
    <>
      <PageHeader
        index="404"
        eyebrow="NOT FOUND"
        meta="LOST IN VISUAL"
        title="页面不存在"
        en="THE PAGE YOU ARE LOOKING FOR IS NOT HERE"
        intro="这个页面可能已经被移动，或者链接有误。回到首页，继续浏览作品。"
      />
      <div className="container not-found">
        <Link className="btn btn--solid" to="/">
          回到首页
        </Link>
        <Link className="link-arrow" to="/work">
          查看全部作品
        </Link>
      </div>
      <SiteFooter />
    </>
  )
}
