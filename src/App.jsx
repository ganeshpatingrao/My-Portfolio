import { motion } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Backdrop from './components/Backdrop'
import Figure from './components/Figure'
import PhotoGuide, { HeroOnly } from './components/PhotoGuide'

export default function App() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
      <CustomCursor />
      <Backdrop />
      <HeroOnly><Figure /></HeroOnly>
      <PhotoGuide />
      <Navbar />
      <main><Hero /><About /><Skills /><Projects /><Contact /></main>
    </motion.div>
  )
}
