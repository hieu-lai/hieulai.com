import { About } from './about'
import { Experience } from './experience'
import { Footer } from './footer'
import { Projects } from './projects'

export function Right() {
  return (
    <div className="relative z-10 flex-1 px-4 md:min-w-md md:pr-4 md:pl-0">
      <div className="space-y-32 py-20">
        <About />
        <Experience />
        <Projects />
        <Footer />
      </div>
    </div>
  )
}
