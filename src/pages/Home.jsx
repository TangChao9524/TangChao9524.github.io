import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import HomeAbout from '../components/HomeAbout'
import WorkCategories from '../components/WorkCategories'
import Contact from '../components/Contact'
import usePageTitle from '../lib/usePageTitle'

export default function Home() {
  usePageTitle(null)

  return (
    <>
      <Hero />
      <Marquee />
      <HomeAbout />
      <WorkCategories />
      <Contact />
    </>
  )
}
