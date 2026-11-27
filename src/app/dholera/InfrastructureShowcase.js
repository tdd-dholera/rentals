'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Icon } from '../SiteIcons'
import styles from './InfrastructureShowcase.module.css'

const facilityIcons = {
  'hyatt-place': 'hotel',
  'food-court': 'utensils',
  hospital: 'hospital',
  'corporate-hotel': 'buildings',
  school: 'graduationCap',
  'fire-station': 'flame'
}

export default function InfrastructureShowcase ({ facilities }) {
  const showcaseId = useId()
  const selectorRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeFacility = facilities[activeIndex]

  useEffect(() => {
    const selector = selectorRef.current
    if (selector.scrollWidth <= selector.clientWidth) return

    const activeButton = selector.querySelector('[aria-pressed="true"]')
    const { left, right } = activeButton.getBoundingClientRect()
    const bounds = selector.getBoundingClientRect()

    if (left < bounds.left) selector.scrollBy({ left: left - bounds.left })
    if (right > bounds.right) selector.scrollBy({ left: right - bounds.right })
  }, [activeIndex])

  function stepFacility (direction) {
    setActiveIndex(index => (index + direction + facilities.length) % facilities.length)
  }

  return (
    <div className={styles.showcase}>
      <div ref={selectorRef} className={styles.selector} role='group' aria-label='Choose a facility'>
        {facilities.map(({ id, label }, index) => (
          <button
            key={id}
            type='button'
            className={styles.facilityButton}
            aria-pressed={activeIndex === index}
            aria-controls={`${showcaseId}-${id}`}
            onClick={() => setActiveIndex(index)}
          >
            {label}
            <span className={styles.chevron} aria-hidden='true' />
          </button>
        ))}
      </div>

      <div className={styles.card}>
        {facilities.map(({ id, title, category, status, description }, index) => (
          <article
            key={id}
            id={`${showcaseId}-${id}`}
            aria-labelledby={`${showcaseId}-${id}-title`}
            hidden={index !== activeIndex}
          >
            <div className={styles.cardHeader}>
              <span className={styles.facilityIcon} data-icon={facilityIcons[id]}>
                <Icon name={facilityIcons[id]} />
              </span>
              <div>
                <p className={styles.category}>{category}</p>
                {status && <p className={styles.developmentStatus}>{status}</p>}
              </div>
            </div>
            <div className={styles.copy}>
              <h3 id={`${showcaseId}-${id}-title`}>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
        <div className={styles.controls}>
          <span className={styles.counter} role='status'>
            <span className='sr-only'>{activeFacility.title}, facility </span>
            {activeIndex + 1} of {facilities.length}
          </span>
          <div className={styles.arrows} role='group' aria-label='Browse facilities'>
            <button type='button' aria-label='Previous facility' onClick={() => stepFacility(-1)}>
              <Icon name='arrow' />
            </button>
            <button type='button' aria-label='Next facility' onClick={() => stepFacility(1)}>
              <Icon name='arrow' />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
