import './styles.css'
import { gsap } from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'

// Register GSAP plugins
gsap.registerPlugin(MotionPathPlugin)

console.log('ResearchSat site initialized')

document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimation()
  initVialComparison()
  initRoadmapTimeline()
})

/**
 * FIG. 01 — HERO TRAJECTORY SCHEMATIC ANIMATIONS
 */
function initHeroAnimation() {
  const satellite = document.querySelector('.satellite-orbit')
  const heroSvg = document.getElementById('hero-trajectory-svg')

  if (!satellite || !heroSvg) return

  // 1. Initialize the infinite satellite orbit path animation
  const orbitTween = gsap.to(satellite, {
    duration: 24,
    ease: 'none',
    repeat: -1,
    motionPath: {
      path: 'M 820 110 a 280 290 0 1 1 0 580 a 280 290 0 1 1 0 -580 Z',
      autoRotate: true,
    }
  })

  // 2. Interactive hover control: accelerate satellite on mouseover
  const container = document.querySelector('.hero-diagram-container')
  if (container) {
    container.addEventListener('mouseenter', () => {
      gsap.to(orbitTween, { timeScale: 3.5, duration: 1.2, ease: 'power2.out' })
      // Subtle pulse effect on path stroke-width
      gsap.to('#hero-orbit-ellipse', { strokeWidth: 1.8, duration: 0.6, ease: 'power1.out' })
    })
    container.addEventListener('mouseleave', () => {
      gsap.to(orbitTween, { timeScale: 1, duration: 1.5, ease: 'power2.out' })
      gsap.to('#hero-orbit-ellipse', { strokeWidth: 1.2, duration: 0.8, ease: 'power1.out' })
    })
  }

  // 3. Technical Intro Drawing Timeline (page load)
  const introTl = gsap.timeline({ defaults: { ease: 'power2.out' } })

  // Animate surface line
  const surfaceLine = document.getElementById('hero-surface-line')
  if (surfaceLine) {
    const len = surfaceLine.getTotalLength()
    gsap.set(surfaceLine, { strokeDasharray: len, strokeDashoffset: len })
    introTl.to(surfaceLine, { strokeDashoffset: 0, duration: 1.2 })
  }

  // Fade in altitude dashed lines and labels
  introTl.fromTo('.hero-altitude-lines', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.6')
  introTl.fromTo('.hero-altitude-labels text', 
    { opacity: 0, x: -15 }, 
    { opacity: 1, x: 0, duration: 0.8, stagger: 0.15 }, 
    '-=0.4'
  )

  // Draw in the suborbital path arc
  const suborbitalArc = document.getElementById('hero-suborbital-arc')
  if (suborbitalArc) {
    const len = suborbitalArc.getTotalLength()
    gsap.set(suborbitalArc, { strokeDasharray: len, strokeDashoffset: len })
    introTl.to(suborbitalArc, { strokeDashoffset: 0, duration: 1.6 }, '-=0.4')
  }

  // Draw in the orbit ellipse path
  const orbitEllipse = document.getElementById('hero-orbit-ellipse')
  if (orbitEllipse) {
    const len = orbitEllipse.getTotalLength()
    gsap.set(orbitEllipse, { strokeDasharray: len, strokeDashoffset: len })
    introTl.to(orbitEllipse, { strokeDashoffset: 0, duration: 2.0 }, '-=1.2')
  }

  // Reveal satellite, labels, and station indicators
  introTl.fromTo(satellite, { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.6 }, '-=0.6')
  introTl.fromTo('#hero-apogee-dot', { scale: 0 }, { scale: 1, transformOrigin: 'center', duration: 0.4 }, '-=0.4')
  
  // Stagger station lines & labels
  introTl.fromTo('.hero-station-lines line', 
    { scaleY: 0 }, 
    { scaleY: 1, transformOrigin: 'bottom', duration: 0.5, stagger: 0.08 }, 
    '-=0.6'
  )
  introTl.fromTo('.hero-station-labels text', 
    { opacity: 0, y: 10 }, 
    { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, 
    '-=0.4'
  )

  // Reveal callout tags and micro-G annotations
  introTl.fromTo('.hero-label-accent', { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.5 }, '-=0.2')
  introTl.fromTo('.hero-label-ink', { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.5 }, '-=0.3')
  introTl.fromTo('.hero-microg-callout', { opacity: 0 }, { opacity: 1, duration: 0.8 }, '-=0.2')
  introTl.fromTo('.hero-label-subtle', { opacity: 0 }, { opacity: 1, duration: 0.6, stagger: 0.1 }, '-=0.6')
}

/**
 * FIG. 02 — SEDIMENTATION & CONVECTION COMPARISON (VIALS)
 */
function initVialComparison() {
  const particles1G = document.querySelectorAll('.vial-1g-particles circle')
  const particlesUG = document.querySelectorAll('.vial-ug-particles circle')
  const vialContainer = document.querySelector('.vial-1g-particles')

  if (!vialContainer) return

  // Float suspended microgravity particles infinitely
  particlesUG.forEach((circle, i) => {
    // Generate organic, fluid floating movements using sine eases
    gsap.to(circle, {
      x: () => (Math.random() - 0.5) * 16,
      y: () => (Math.random() - 0.5) * 16,
      duration: () => 2.5 + Math.random() * 2.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: i * 0.12
    })
  })

  // Scroll Trigger animation: drop and settle 1G particles when scrolled into view
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gsap.from(particles1G, {
          attr: { cy: 30 },
          duration: 1.8,
          ease: 'bounce.out',
          stagger: {
            amount: 0.4
          }
        })
        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.25 })

  observer.observe(vialContainer)
}

/**
 * FIG. 03 — ROADMAP TIMELINE
 */
function initRoadmapTimeline() {
  const mainLine = document.getElementById('roadmap-main-line')
  const timelineSvg = document.getElementById('roadmap-timeline-svg')

  if (!mainLine || !timelineSvg) return

  // Scroll Trigger roadmap animation when it enters the viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

        // Draw main axis line
        const len = mainLine.getTotalLength()
        gsap.set(mainLine, { strokeDasharray: len, strokeDashoffset: len })
        tl.to(mainLine, { strokeDashoffset: 0, duration: 1.4 })

        // Reveal timeline tickmarks
        tl.fromTo('.roadmap-ticks line', 
          { scaleY: 0 }, 
          { scaleY: 1, transformOrigin: 'center', duration: 0.4, stagger: 0.08 }, 
          '-=0.8'
        )

        // Expand roadmap nodes
        tl.fromTo('.roadmap-nodes circle', 
          { scale: 0 }, 
          { scale: 1, transformOrigin: 'center', duration: 0.6, stagger: 0.12, ease: 'back.out(1.6)' }, 
          '-=0.6'
        )

        // Slide labels into view
        tl.fromTo('.roadmap-labels-top text', 
          { opacity: 0, y: -12 }, 
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.08 }, 
          '-=0.5'
        )
        tl.fromTo('.roadmap-labels-bottom text', 
          { opacity: 0, y: 12 }, 
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.05 }, 
          '-=0.6'
        )

        // Pulse the active upcoming node (Mission 03) infinitely
        const circles = document.querySelectorAll('.roadmap-nodes circle')
        if (circles && circles[2]) {
          gsap.to(circles[2], {
            scale: 1.25,
            duration: 1.2,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            transformOrigin: 'center'
          })
        }

        observer.unobserve(entry.target)
      }
    })
  }, { threshold: 0.2 })

  observer.observe(timelineSvg)
}
