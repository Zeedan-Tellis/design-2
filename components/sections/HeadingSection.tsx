"use client"


interface HeadingSectionProps {
  watermark: string
  title: string
  description: string
}

const HeadingSection = ({ watermark, title, description }: HeadingSectionProps) => {
  return (
    <div className="mb-10">
      <div className="text-center relative">
        <h2 className="tra-header txt-color-02">{watermark}</h2>
        <h3 className="h3-xl txt-color-01">{title}</h3>
        <p className="p-lg txt-color-05">
          {description}
        </p>
      </div>
    </div>
  )
}

export default HeadingSection
