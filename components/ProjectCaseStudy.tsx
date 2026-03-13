'use client'

import { MapPin, Maximize2 } from 'lucide-react'
import ScrollAnimator from './ScrollAnimator'

interface ProjectCaseStudyProps {
  title: string
  location: string
  surface: string
  category: string
  description: string
  image: string
  reverse?: boolean
}

export default function ProjectCaseStudy({
  title,
  location,
  surface,
  category,
  description,
  image,
  reverse = false,
}: ProjectCaseStudyProps) {
  return (
    <div className="flex flex-col lg:flex-row items-stretch overflow-hidden">
      {/* Image — 60% */}
      <ScrollAnimator
        variant="slideLeft"
        className={`w-full lg:w-[60%] ${reverse ? 'lg:order-2' : ''}`}
      >
        <div className={`h-72 lg:h-96 overflow-hidden ${reverse ? 'lg:rounded-r-2xl' : 'lg:rounded-r-2xl'}`}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
          />
        </div>
      </ScrollAnimator>

      {/* Details — 40% */}
      <ScrollAnimator
        variant="slideRight"
        className={`w-full lg:w-[40%] ${reverse ? 'lg:order-1' : ''}`}
      >
        <div className="bg-sage h-full flex items-center p-8 lg:p-12">
          <div>
            {/* Category tag */}
            <span className="inline-block bg-accent/10 text-accent text-xs font-semibold px-3 py-1.5 rounded-full mb-4 capitalize">
              {category}
            </span>

            <h3 className="font-serif text-2xl sm:text-3xl text-charcoal mb-4">{title}</h3>

            <div className="flex items-center gap-4 text-text-light text-sm mb-4">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} />
                {location}
              </span>
              <span className="inline-block bg-charcoal/10 text-charcoal text-xs font-medium px-3 py-1 rounded-full">
                {surface}
              </span>
            </div>

            <p className="text-text leading-relaxed">{description}</p>
          </div>
        </div>
      </ScrollAnimator>
    </div>
  )
}
