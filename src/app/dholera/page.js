import Image, { getImageProps } from 'next/image'
import Link from 'next/link'
import SiteNavigation from '../SiteNavigation'
import SiteFooter from '../SiteFooter'
import { Icon } from '../SiteIcons'
import InfrastructureShowcase from './InfrastructureShowcase'
import CompanyCarousel from './CompanyCarousel'
import heroImage from '@/assets/Why-Dholera.webp'
import desktopHeroImage from '@/assets/dholera-desktop-hero.webp'
import locationMap from '@/assets/dholera-location-map.webp'
import abcdBuildingImage from '@/assets/dholera-abcd-building-photo.webp'
import waterTreatmentImage from '@/assets/dholera-wtp-photo.webp'
import riverfrontImage from '@/assets/dholera-adhiya-river-photo.webp'
import solarParkImage from '@/assets/dholera-solar-park-photo.webp'
import styles from './DholeraPage.module.css'

const title = 'About Dholera Smart City | Rentals in Dholera'
const description =
  'Explore Dholera Smart City’s Activation Area, ABCD Building, water treatment plant, riverfront flood protection and solar park.'
const whatsappMessage =
  'Hello, I would like to explore rental opportunities in Dholera.'
const whatsappUrl = `https://wa.me/918448094508?text=${encodeURIComponent(
  whatsappMessage
)}`

export const metadata = {
  title,
  description,
  alternates: { canonical: '/dholera' },
  openGraph: {
    title,
    description,
    url: '/dholera',
    images: [
      { url: heroImage.src, alt: 'Aerial view of land and roads in Dholera' }
    ]
  }
}

const breadcrumbItems = [
  { name: 'Home', href: '/' },
  { name: 'About Dholera', href: metadata.alternates.canonical }
]

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbItems.map(({ name, href }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: new URL(href, 'https://www.rentalsindholera.com').href
  }))
}

const highlights = [
  {
    icon: 'sprout',
    text: 'India’s first greenfield smart city'
  },
  { icon: 'layers', text: 'Government backed infrastructure projects' },
  {
    icon: 'cpu',
    text: '6 Lakh+ crore investments'
  },
  { icon: 'buildings', text: 'Planned residential and commercial zones' },
  { icon: 'team', text: 'Growing employment and business opportunities' },
  {
    icon: 'visit',
    text: 'High ROI potential'
  }
]

const developments = [
  {
    title: 'Dholera Activation Area',
    description:
      'The Dholera Activation Area is the first developed phase of Dholera Smart City, covering around 22.54 sq. km. It includes modern roads, underground utilities, water supply, drainage and essential infrastructure to support residential and industrial development.',
    image: heroImage,
    alt: 'Aerial view of roads and industrial sites in Dholera',
    icon: 'layers'
  },
  {
    title: 'ABCD Building',
    description:
      'The ABCD (Administrative and Business Centre for Dholera) Building is an important administrative hub of Dholera SIR. It houses government offices and smart city facilities to support business activities, city management and development.',
    image: abcdBuildingImage,
    alt: 'Aerial view of the ABCD Building and its entrance plaza in Dholera',
    icon: 'buildings'
  },
  {
    id: 'water-treatment-plant',
    title: 'Water Treatment Plant (WTP)',
    category: 'Water supply',
    status: '50 MLD capacity',
    description:
      "The Dholera Water Treatment Plant is designed to supply clean and treated water to support the city's residential, commercial and industrial needs. The plant has a reported treatment capacity of 50 MLD (million litres per day).",
    image: waterTreatmentImage,
    alt: 'Aerial view of the Dholera Water Treatment Plant and its circular basins',
    icon: 'droplet'
  },
  {
    id: 'riverfront',
    title: 'Dholera Riverfront',
    category: 'Flood management',
    description:
      "The Dholera Riverfront is part of the city's flood management infrastructure along the Adhiya River. It includes river training and bunding work designed to help manage water flow and protect the developing city from flooding.",
    image: riverfrontImage,
    alt: 'Stone-lined Adhiya River flood embankment in Dholera',
    icon: 'shieldCheck'
  },
  {
    id: 'solar-park',
    title: 'Dholera Solar Park',
    category: 'Renewable energy',
    status: 'Tata Power’s 300 MW plant operational',
    description:
      "Dholera Solar Park is a major renewable energy project planned to generate large-scale clean electricity. Its development supports green energy production and provides power infrastructure for the region's growing industrial needs. A 300 MW solar power plant by Tata Power is already operational.",
    image: solarParkImage,
    alt: 'Rows of solar panels at Tata Power’s 300 MW plant in Dholera',
    icon: 'sun'
  }
]

const [activationArea, abcdBuilding, ...utilityDevelopments] = developments

const connectivityProjects = [
  {
    title: 'Dholera International Airport',
    icon: 'plane',
    description:
      'Dholera International Airport is designed to improve air connectivity for Dholera SIR and support passenger travel, cargo transport, business activity and future industrial growth.'
  },
  {
    title: 'Ahmedabad–Dholera Expressway',
    icon: 'road',
    description:
      'The Ahmedabad-Dholera Expressway is a 109 km greenfield highway connecting Ahmedabad with Dholera. It offers faster road connectivity, reduces travel time and makes transportation easier for businesses, industries and visitors.'
  },
  {
    title: 'Ahmedabad–Dholera Semi High-Speed Rail',
    icon: 'train',
    description:
      'The Ahmedabad-Dholera Semi High-Speed Rail project is planned to connect Ahmedabad with Dholera through a 134 km railway line. It will provide faster passenger travel and improve connectivity to Dholera SIR and its upcoming airport.'
  },
  {
    title: 'Dedicated Freight Corridor (DFC)',
    icon: 'layers',
    description:
      'The Dedicated Freight Corridor (DFC) is a dedicated railway network for transporting goods across major industrial and business regions. Its wider connectivity with Dholera will help improve cargo movement, reduce transportation time and support industrial logistics.'
  },
  {
    title: 'Proposed Dedicated Seaport by Adani Group',
    icon: 'ship',
    description:
      'A proposed seaport near Dholera is expected to strengthen Gujarat’s sea connectivity and support cargo transportation and international trade. It could create new opportunities for industrial exports, imports and logistics businesses in the region.'
  }
]

const facilities = [
  {
    id: 'hyatt-place',
    label: 'Hyatt Place',
    title: 'Hyatt Place Dholera',
    category: 'Hospitality',
    status: 'Under construction',
    description:
      'Hyatt Place Dholera is an upcoming premium hotel project designed to provide comfortable accommodation for business travellers, investors and visitors. It will add modern hospitality facilities to Dholera SIR.'
  },
  {
    id: 'food-court',
    label: 'Food Court',
    title: 'Multi-Cuisine Food Court',
    category: 'Dining',
    status: 'Construction complete',
    description:
      'Construction of the Dholera Multi-Cuisine Food Court was completed in July 2026. Its food counters, shops and seating areas are designed to serve employees, residents, investors and visitors.'
  },
  {
    id: 'hospital',
    label: 'Hospital',
    title: 'Multispecialty Hospital',
    category: 'Healthcare',
    status: 'Under construction',
    description:
      'The upcoming 200-bed Multispecialty Hospital in Dholera will provide healthcare services for residents, workers and industrial professionals. It aims to improve access to medical facilities and emergency healthcare in the region.'
  },
  {
    id: 'corporate-hotel',
    label: 'Corporate Hotel',
    title: 'Corporate Hotel',
    category: 'Hospitality',
    status: 'Under construction',
    description:
      'The proposed Corporate Hotel in Dholera is planned to provide accommodation for business travellers, company executives and investors. It will support corporate visits, business meetings and growing industrial activities in Dholera SIR.'
  },
  {
    id: 'school',
    label: 'School',
    title: 'Integrated School',
    category: 'Education',
    status: 'Building ready',
    description:
      'The upcoming Integrated School in Dholera is planned to provide education from Nursery to Class 12. Designed around CBSE/IB standards, it will support families and professionals planning to live and work in Dholera.'
  },
  {
    id: 'fire-station',
    label: 'Fire Station',
    title: 'Fire Station',
    category: 'Public safety',
    status: 'Construction complete',
    description:
      'The Dholera Fire Station is being developed to provide fire safety and emergency response services. With dedicated vehicle garages and emergency facilities, it will help improve public safety across the developing city support business activities, city management and development.'
  },
]

function DevelopmentCard ({ development, featured = false }) {
  const { title, description, image, alt, icon } = development

  return (
    <article className={featured ? styles.featuredCard : styles.card}>
      <div className={styles.cardMedia}>
        <Image
          src={image}
          alt={alt}
          fill
          sizes={
            featured
              ? '(min-width: 1200px) 580px, (min-width: 761px) calc(50vw - 20px), min(620px, calc(100vw - 28px))'
              : '(min-width: 1200px) 570px, (min-width: 761px) calc(50vw - 31px), (min-width: 540px) min(285px, calc(46vw - 13px)), calc(76vw - 22px)'
          }
        />
      </div>
      <div className={styles.cardContent}>
        <span className={styles.cardIcon}>
          <Icon name={icon} />
        </span>
        <div className={styles.cardCopy}>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>
    </article>
  )
}

export default function DholeraPage () {
  const heroImageOptions = {
    alt: 'Aerial view of the Dholera Special Investment Region',
    fill: true,
    loading: 'eager',
    fetchPriority: 'high'
  }
  const { props: desktopHero } = getImageProps({
    ...heroImageOptions,
    src: desktopHeroImage,
    sizes: '62vw'
  })
  const { props: mobileHero } = getImageProps({
    ...heroImageOptions,
    src: heroImage,
    sizes: '100vw'
  })

  return (
    <main id='top'>
      <SiteNavigation page='dholera' />
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <nav className={`shell ${styles.breadcrumb}`} aria-label='Breadcrumb'>
        <ol>
          {breadcrumbItems.map(({ name, href }, index) => (
            <li key={href}>
              {index === 0 ? (
                <Link href={href}>{name}</Link>
              ) : (
                <span aria-current='page'>{name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>

      <section
        id='dholera-hero'
        className={styles.hero}
        aria-labelledby='dholera-hero-title'
      >
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 id='dholera-hero-title'>
              About<span> Dholera</span>
            </h1>
            <p className={styles.heroDescription}>
              Dholera is a developing smart city in Gujarat, offering growing
              opportunities in real estate, rental income, and long-term
              property investment.
            </p>
            <a
              className={`button ${styles.heroCta}`}
              href={whatsappUrl}
              target='_blank'
              rel='noreferrer'
              aria-label='Explore Rental Options on WhatsApp (opens in a new tab)'
            >
              <Icon name='whatsapp' />
              Explore Rental Options
            </a>
          </div>
        </div>
        <picture className={styles.heroVisual}>
          <source
            media='(min-width: 900px)'
            srcSet={desktopHero.srcSet}
            sizes={desktopHero.sizes}
          />
          <img {...mobileHero} />
        </picture>
      </section>

      <section
        className={styles.overview}
        id='why-dholera'
        aria-labelledby='dholera-overview-title'
      >
        <div className={`shell ${styles.overviewGrid}`}>
          <div>
            <div className='section-heading'>
              <h2
                id='dholera-overview-title'
                className={`section-title ${styles.overviewTitle}`}
              >
                What is Dholera Smart City?
              </h2>
            </div>
            <p className={styles.intro}>
              Dholera is a planned smart city and emerging semiconductor hub in
              Gujarat, about 100 km from Ahmedabad. As a key development under
              the Delhi Mumbai Industrial Corridor (DMIC), the city is being
              planned with world class infrastructure, industrial zones, and
              modern urban facilities.
            </p>
            <figure className={styles.overviewMedia}>
              <div className={styles.overviewMapFrame}>
                <div className={styles.overviewMapCrop}>
                  <Image
                    src={locationMap}
                    alt='Draft development map of Dholera SIR showing the Activation Zone, planned land uses, nearby villages, and the zoning legend.'
                    sizes='(min-width: 1000px) 560px, (min-width: 800px) 53vw, (min-width: 520px) 560px, calc(118vw - 44px)'
                  />
                </div>
              </div>
            </figure>
          </div>
          <div className={styles.highlightsCard}>
            <h3 className={styles.highlightsTitle}>
              <Icon name='buildings' /> Key Highlights
            </h3>
            <ul className={styles.highlights} role='list'>
              {highlights.map(({ icon, text }) => (
                <li key={icon}>
                  <span className={styles.highlightIcon}>
                    <Icon name={icon} />
                  </span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        className={styles.developments}
        id='major-developments'
        aria-labelledby='dholera-developments-title'
      >
        <div className='shell'>
          <div className='section-heading'>
            <h2 id='dholera-developments-title' className='section-title'>
              Major Developments in Dholera
            </h2>
          </div>
          <DevelopmentCard development={activationArea} featured />
          <ul
            className={styles.cards}
            role='list'
            tabIndex={0}
            aria-labelledby='dholera-developments-title'
          >
            {[abcdBuilding, ...utilityDevelopments].map(development => (
              <li key={development.title}>
                <DevelopmentCard development={development} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id='social-infrastructure'
        className={styles.socialInfrastructure}
        aria-labelledby='social-infrastructure-title'
      >
        <div className='shell'>
          <h2 id='social-infrastructure-title' className='section-title'>
            Upcoming Social Infrastructure & Facilities in Dholera SIR
          </h2>
          <InfrastructureShowcase facilities={facilities} />
        </div>
      </section>

      <section
        id='major-connectivity-projects'
        className={styles.connectivity}
        aria-labelledby='dholera-connectivity-title'
      >
        <div className='shell'>
          <h2 id='dholera-connectivity-title' className='section-title'>
            Major Connectivity Projects in Dholera
          </h2>
          <ul className={styles.connectivityList} role='list'>
            {connectivityProjects.map(({ title, icon, description }) => (
              <li key={title}>
                <span className={styles.connectivityIcon}>
                  <Icon name={icon} />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CompanyCarousel />
      <SiteFooter />
    </main>
  )
}
