import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Reveal({ children, y = 40, duration = 0.9, start = 'top 85%' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start,
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    // Re-evaluate immediately in case the trigger's start point is already
    // past the current scroll position (e.g. a fresh mount after a
    // React StrictMode remount, or content above pushing layout down).
    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [y, duration, start])

  return <div ref={ref}>{children}</div>
}
