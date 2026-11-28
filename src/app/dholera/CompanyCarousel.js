'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '../SiteIcons'
import styles from './CompanyCarousel.module.css'

const companies = [
  {
    title: 'Tata Semiconductor Plant in Dholera',
    name: 'Tata Electronics',
    sector: 'Semiconductors',
    logo: 'tata-electronics.webp',
    description:
      "Tata Electronics is developing a major semiconductor manufacturing plant in Dholera. The project will manufacture advanced computer chips and strengthen India's electronics and semiconductor industry."
  },
  {
    title: 'ReNew Solar Cell Manufacturing',
    name: 'ReNew',
    sector: 'Renewable energy',
    logo: 'renew.webp',
    description:
      "ReNew is involved in solar energy development and manufacturing in Gujarat. Its presence supports clean energy production, solar manufacturing and the growth of Dholera's renewable energy sector."
  },
  {
    title: 'INOX Air Products',
    sector: 'Industrial gases',
    logo: 'inox-air-products.webp',
    description:
      'INOX Air Products has announced plans for an electronic specialty gas facility in Dholera. These high purity gases are important for semiconductor manufacturing and other advanced industries.'
  },
  {
    title: 'Tillman Global',
    sector: 'Digital infrastructure',
    logo: 'tillman-global.webp',
    description:
      'Tillman Global is associated with proposed digital infrastructure development in Dholera. Its planned investment is linked to the growing demand for data centres and digital connectivity.'
  },
  {
    title: 'L&T Vyoma',
    sector: 'Data centres',
    logo: 'lt-vyoma.webp',
    description:
      "L&T Vyoma has proposed a large AI-ready data centre campus in Dholera. The project aims to support cloud computing, artificial intelligence, data storage and India's growing digital infrastructure needs."
  },
  {
    title: 'GREW Energy',
    name: 'GREW Solar',
    sector: 'Solar manufacturing',
    logo: 'grew-energy.webp',
    description:
      "GREW Energy is a solar manufacturing company focused on producing solar modules. Its proposed industrial presence in the Dholera region supports India's growing solar manufacturing industry and clean energy goals."
  },
  {
    title: 'Torrent Power',
    sector: 'Power distribution',
    logo: 'torrent-power.webp',
    description:
      'Torrent Power is associated with power distribution infrastructure in Dholera SIR. Reliable electricity supply is essential for supporting industries, businesses and future development in the region.'
  },
  {
    title: 'Jabil',
    sector: 'Electronics manufacturing',
    logo: 'jabil.webp',
    lightLogo: true,
    description:
      "Jabil is a global manufacturing solutions company. Its reported investment interest in Dholera is linked to advanced electronics and silicon photonics manufacturing, supporting India's growing electronics industry."
  },
  {
    title: 'NextGen Semiconductors',
    sector: 'Semiconductors',
    logo: 'nextgen-semiconductors.webp',
    description:
      "NextGen Semiconductors is associated with the proposed semiconductor and optoelectronics industry in Dholera. The projects aim to support advanced chip manufacturing and strengthen India's electronics ecosystem."
  },
  {
    title: 'Tsingshan Group',
    sector: 'Steel and batteries',
    logo: 'tsingshan-group.webp',
    lightLogo: true,
    description:
      'Tsingshan Group is a global industrial company known for stainless steel and battery related manufacturing. Its investment plans in Dholera are linked to steel production and electric vehicle battery manufacturing.'
  },
  {
    title: 'DHL Group',
    name: 'DHL Express',
    sector: 'Semiconductor logistics',
    logo: 'dhl-group.webp',
    description:
      "DHL Group, a global logistics and supply chain company, plans to establish a specialised semiconductor warehouse in Dholera. The proposed facility will support safe storage and transportation of semiconductor materials and equipment, strengthening Dholera's growing semiconductor industry."
  }
]

export default function CompanyCarousel () {
  const trackRef = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const track = trackRef.current

    function updateControls () {
      setAtStart(track.scrollLeft <= 1)
      setAtEnd(track.scrollLeft >= track.scrollWidth - track.clientWidth - 1)
    }

    const observer = new ResizeObserver(updateControls)
    observer.observe(track)
    track.addEventListener('scroll', updateControls, { passive: true })
    updateControls()

    return () => {
      observer.disconnect()
      track.removeEventListener('scroll', updateControls)
    }
  }, [])

  function step (direction) {
    if ((direction < 0 && atStart) || (direction > 0 && atEnd)) return

    const track = trackRef.current
    const [firstCard, secondCard] = track.children
    const distance = secondCard.offsetLeft - firstCard.offsetLeft
    track.scrollBy({ left: distance * direction })
  }

  return (
    <section
      id='dholera-companies'
      className={styles.section}
      aria-labelledby='dholera-companies-title'
    >
      <div className='shell'>
        <div className={styles.header}>
          <div>
            <h2 id='dholera-companies-title' className='section-title'>
              Top Companies Investing in Dholera SIR
            </h2>
          </div>
          <div className={styles.controls} role='group' aria-label='Company carousel controls'>
            <button
              type='button'
              aria-label='Previous company'
              aria-controls='dholera-company-cards'
              aria-disabled={atStart}
              onClick={() => step(-1)}
            >
              <Icon name='arrow' />
            </button>
            <button
              type='button'
              aria-label='Next company'
              aria-controls='dholera-company-cards'
              aria-disabled={atEnd}
              onClick={() => step(1)}
            >
              <Icon name='arrow' />
            </button>
          </div>
        </div>
        <ul
          ref={trackRef}
          id='dholera-company-cards'
          className={styles.track}
          role='list'
          tabIndex={0}
          aria-labelledby='dholera-companies-title'
        >
          {companies.map(({ title, name = title, sector, logo, lightLogo, description }) => (
            <li className={styles.card} key={title}>
              <div className={styles.logo}>
                <Image
                  src={`/images/dholera-companies/${logo}`}
                  alt={`${name} logo`}
                  width={160}
                  height={52}
                  className={lightLogo ? styles.lightLogo : undefined}
                  unoptimized
                />
              </div>
              <p className={styles.sector}>{sector}</p>
              <h3>{title}</h3>
              <p className={styles.description}>{description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
