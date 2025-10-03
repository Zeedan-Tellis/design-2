'use client'

import { useState, useEffect } from 'react'

interface BackToTopProps {
  targetId?: string
  className?: string
}

export default function BackToTop({ targetId, className = '' }: BackToTopProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTarget = () => {
    if (targetId) {
      const element = document.getElementById(targetId)
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        })
      }
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }

  return (
    <div className={`${isVisible ? 'block' : 'hidden'}`}>
      <button
        id="scrollUp"
        onClick={scrollToTarget}
        className={`${className}`}
        style={{ display: 'block' }}
        aria-label="Back to top"
      />
    </div>
  )
}