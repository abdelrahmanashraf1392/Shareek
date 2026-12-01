import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { photoStyle } from '../utils/images.js'

export default function ListingCard({ listing }) {
  const { t, pick, lang } = useLanguage()
  const price = listing.price.toLocaleString(lang === 'ar' ? 'ar-EG' : 'en-US')

  return (
    <Link to={`/listing/${listing.id}`} className="sh-card d-flex flex-column h-100 text-decoration-none">
      <div className="sh-card-photo" style={photoStyle(listing)}>
        <span className="sh-pill">{t(`kinds.${listing.kind}`)}</span>
      </div>
      <div className="p-3 d-flex flex-column gap-2 flex-grow-1">
        <div className="fw-bold sh-text">{pick(listing.title)}</div>
        <div className="sh-muted small">{pick(listing.area)}</div>
        <div className="d-flex flex-wrap gap-2">
          {listing.amenities.slice(0, 2).map((a) => (
            <span key={a} className="sh-chip">{t(`amenities.${a}`)}</span>
          ))}
        </div>
        <div className="mt-auto pt-2">
          <span className="sh-price">{price} {t('common.egp')}</span>{' '}
          <span className="sh-muted small">{t('common.perMonth')}</span>
        </div>
      </div>
    </Link>
  )
}
