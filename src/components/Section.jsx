
import React from 'react'
export default function Section({id, eyebrow, title, subtitle, children, className=''}){
  return (
    <section id={id} className={`py-12 md:py-16 ${className}`}>
      <div className="container-default">
        {(eyebrow || title) && (
          <div className="mb-8 md:mb-10">
            {eyebrow && <div className="text-sjred font-semibold tracking-wider uppercase text-sm">{eyebrow}</div>}
            {title && <h2 className="text-2xl md:text-3xl font-bold text-sjnavy mt-2">{title}</h2>}
            {subtitle && <p className="text-sjslate/80 mt-2 max-w-3xl">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
