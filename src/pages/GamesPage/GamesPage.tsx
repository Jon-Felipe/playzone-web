import { useState } from 'react';
import { useParams } from 'react-router';
import {
  FiMonitor,
  FiShoppingCart,
  FiThumbsUp,
  FiPlus,
  FiZap,
  FiBookmark,
  FiGift,
  FiShield,
  FiGlobe,
  FiSliders,
  FiUser,
  FiCloud,
  FiSun,
  FiCheck,
} from 'react-icons/fi';

// extras
import styles from './GamesPage.module.css';
import { games } from '../../extras/dummy_data';
import { formatDate, formatPrice, getDiscount } from '../../extras/helpers';
import { AiFillTrophy } from 'react-icons/ai';

const featureIcons = [FiSun, FiGlobe, FiSliders, FiUser, FiCloud];

function GamesPage() {
  const { id } = useParams();
  const game = games.find((item) => item.id === id) ?? games[0];
  const gallery = game.gallery;
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const defaultEdition =
    game.editions.find((item) => item.id === 'standard') || game.editions[0];
  const [editionId, setEditionId] = useState(defaultEdition.id);
  const [requirementLevel, setRequirementLevel] = useState<
    'minimum' | 'recommended' | 'rayTracingUltra'
  >('minimum');
  const edition =
    game.editions.find((item) => item.id === editionId) ?? defaultEdition;
  const discount = getDiscount(edition);
  const savings = edition.originalPrice - edition.price;
  const requirements = game.systemRequirements[requirementLevel];
  const requirementTabs = [
    { id: 'minimum', label: 'Minimum' },
    { id: 'recommended', label: 'Recommended' },
    { id: 'rayTracingUltra', label: 'Ray Tracing' },
  ] as const;
  const requirementFields = [
    { label: 'Operating System', value: requirements.operatingSystem },
    { label: 'Processor', value: requirements.processor },
    { label: 'Memory', value: requirements.memory },
    { label: 'Graphics', value: requirements.graphics },
    { label: 'Storage', value: requirements.storage },
    { label: 'DirectX', value: requirements.directX },
  ];

  return (
    <div className={styles.page}>
      <div
        className={styles.coverImage}
        style={{ backgroundImage: `url(${game.coverImage})` }}
      />
      <div className={styles.coverOverlay} />

      <div className={styles.overview}>
        <header className={styles.gameHeader}>
          <div className={styles.breadcrumbs}>
            <span>
              <FiMonitor aria-hidden='true' />
              Store
            </span>
            <span>/</span>
            <span>Games</span>
            <span>/</span>
            <span>{game.genres[0]}</span>
            <span>/</span>
            <strong>{game.title}</strong>
          </div>

          <div className={styles.badges}>
            <span className={styles.badge}>FEATURED GAME</span>
            {game.enhancedYear && (
              <span className={`${styles.badge} ${styles.greenBadge}`}>
                <span className={styles.statusDot} />
                ENHANCED {game.enhancedYear}
              </span>
            )}
            <span className={`${styles.badge} ${styles.blueBadge}`}>
              <FiMonitor aria-hidden='true' />
              PC COMPATIBLE
            </span>
          </div>

          <h1 className={styles.title}>
            {game.title}
            {game.subtitle && (
              <span className={styles.subtitle}>: {game.subtitle}</span>
            )}
          </h1>

          <div className={styles.metadata}>
            <div>
              <span className={styles.muted}>Developer:</span>
              <strong>{game.developer}</strong>
            </div>
            <div>
              <span className={styles.muted}>Publisher:</span>
              <strong>{game.publisher}</strong>
            </div>
            <div>
              <span className={styles.muted}>Release Date:</span>
              <strong>{formatDate(game.releaseDate)}</strong>
              {game.enhancedYear && (
                <span className={styles.enhanced}>
                  (Enhanced {game.enhancedYear})
                </span>
              )}
            </div>
            <div className={styles.rating}>
              <FiThumbsUp aria-hidden='true' />
              <strong>{game.rating.label}</strong>
              <span>
                ({game.rating.percentage}% of{' '}
                {game.reviewCount.toLocaleString()} reviews)
              </span>
            </div>
          </div>

          <div className={styles.tags}>
            {game.genres.map((genre) => (
              <span className={styles.tag} key={genre}>
                {genre}
              </span>
            ))}
            <span className={styles.addTag} aria-hidden='true'>
              <FiPlus />
            </span>
          </div>
        </header>

        <div className={styles.layout}>
          {/* LEFT COLUMN */}
          <div className={styles.mainColumn}>
            {/* Gameplay Preview */}
            <div className={styles.gallerySection}>
              <div className={styles.imagePreview}>
                <img
                  src={gallery[selectedImageIndex]?.src || game.coverImage}
                  alt={gallery[selectedImageIndex]?.alt || game.title}
                />

                <div className={styles.imageGradient} />
              </div>

              {/* Screenshot Gallery */}
              <div className={styles.thumbnailGallery}>
                {gallery.map((item, index) => (
                  <button
                    type='button'
                    key={item.id}
                    className={`${styles.thumbnail} ${
                      index === selectedImageIndex ? styles.activeThumbnail : ''
                    }`}
                    aria-label={`View ${item.alt}`}
                    aria-pressed={index === selectedImageIndex}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <img src={item.src} alt={item.alt} />
                  </button>
                ))}
              </div>
            </div>

            {/* About Section */}
            <section className={styles.aboutSection}>
              <h2 className={styles.sectionTitle}>
                ABOUT THE {edition.name.toUpperCase()}
              </h2>

              <p className={styles.description}>
                <strong>{game.title}</strong> {game.description}
                {edition.includedContent.length > 1 && (
                  <>
                    {' '}
                    Experience the complete edition, including{' '}
                    <strong className={styles.highlight}>
                      {edition.includedContent.slice(1).join(' and ')}
                    </strong>
                    .
                  </>
                )}
              </p>

              {/* Included Content */}
              <div className={styles.includedContent}>
                <h3>{edition.name.toUpperCase()} INCLUDES</h3>

                <div className={styles.includedItems}>
                  {edition.includedContent.map((item) => (
                    <div key={item} className={styles.includedItem}>
                      <FiZap />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section className={styles.commonFeatures}>
              <div className={styles.commonFeaturesHeader}>
                <span>KEY EXPERIENCES</span>
                <h2>Game Features</h2>
              </div>

              <div className={styles.commonFeaturesGrid}>
                {game.features.map((feature, index) => {
                  const Icon = featureIcons[index % featureIcons.length];

                  return (
                    <article className={styles.featureCard} key={feature.id}>
                      <div
                        className={styles.featureIcon}
                        style={{
                          color: feature.color,
                          backgroundColor: feature.color
                            ? `${feature.color}20`
                            : undefined,
                        }}
                      >
                        <Icon aria-hidden='true' />
                      </div>

                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className={styles.requirementsSection}>
              <div className={styles.requirementsHeader}>
                <div>
                  <span>HARDWARE PROFILE</span>
                  <h2>System Requirements</h2>
                </div>

                <div className={styles.requirementTabs} role='group'>
                  {requirementTabs.map((tab) => (
                    <button
                      type='button'
                      key={tab.id}
                      className={
                        requirementLevel === tab.id ? styles.activeTab : ''
                      }
                      aria-pressed={requirementLevel === tab.id}
                      onClick={() => setRequirementLevel(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.requirementsGrid}>
                {requirementFields.map((field) => (
                  <div className={styles.requirementItem} key={field.label}>
                    <span>{field.label}</span>
                    <strong>{field.value}</strong>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* RIGHT COLUMN */}
          <aside className={styles.sidebar}>
            {/* Purchase Summary */}
            <div className={styles.purchaseCard}>
              <fieldset className={styles.editions}>
                <legend>SELECT EDITION</legend>
                {game.editions.map((item) => (
                  <label className={styles.editionOption} key={item.id}>
                    <input
                      type='radio'
                      name='game-edition'
                      value={item.id}
                      checked={edition.id === item.id}
                      onChange={() => setEditionId(item.id)}
                    />
                    <span className={styles.editionInfo}>
                      <strong>{item.name}</strong>
                      <small>{item.description}</small>
                    </span>
                    <span className={styles.editionPrice}>
                      {formatPrice(item.price)}
                    </span>
                  </label>
                ))}
              </fieldset>

              <div className={styles.totalHeader}>
                <span>TOTAL PAYABLE</span>
                <strong>TAX INCLUDED</strong>
              </div>

              <div className={styles.totalPrice}>
                <strong>{formatPrice(edition.price)}</strong>

                {discount > 0 && (
                  <>
                    <del>{formatPrice(edition.originalPrice)}</del>
                    <span>SAVE {formatPrice(savings)}</span>
                  </>
                )}
              </div>

              <div className={styles.discountLabel}>
                {discount > 0
                  ? `${discount}% DISCOUNT APPLIED`
                  : edition.name.toUpperCase()}
              </div>

              {/* Purchase Buttons */}
              <div className={styles.purchaseActions}>
                <button type='button' className={styles.addToCart}>
                  <FiShoppingCart aria-hidden='true' />
                  <span>Add to Cart</span>
                </button>

                <div className={styles.secondaryActions}>
                  <button type='button'>
                    <FiBookmark aria-hidden='true' />
                    Wishlist
                  </button>

                  <button type='button'>
                    <FiGift aria-hidden='true' />
                    Gift Friend
                  </button>
                </div>
              </div>

              {/* Delivery Information */}
              <div className={styles.deliveryInfo}>
                <div className={styles.deliveryItem}>
                  <FiZap className={styles.deliveryIcon} />
                  <p>
                    <strong>Instant Delivery:</strong> Key immediately bound to
                    your library.
                  </p>
                </div>

                <div className={styles.deliveryItem}>
                  <FiShield className={styles.shieldIcon} />
                  <p>
                    <strong>14-Day Guarantee:</strong> Refundable under 2 hrs
                    play.
                  </p>
                </div>
              </div>
            </div>

            {/* Player Count */}
            <div className={styles.playerCard}>
              <div className={styles.playerStatus} />

              <div className={styles.playerInfo}>
                <strong>112,480 In-Game</strong>
                <span>Active Players on Playzone Network</span>
              </div>

              <div className={styles.playerChart}>
                <svg viewBox='0 0 100 35' preserveAspectRatio='none'>
                  <path
                    d='M0 23 C15 5, 20 30, 36 17 S57 5, 69 20 S85 0, 100 12'
                    fill='none'
                    stroke='var(--tertiary)'
                    strokeWidth='1.5'
                  />
                </svg>
              </div>
            </div>

            {/* Game Features */}
            <div className={styles.featuresCard}>
              <h3>Game Features</h3>

              <div className={styles.featuresList}>
                {game.features.map((feature, index) => {
                  const Icon = featureIcons[index % featureIcons.length];

                  return (
                    <div key={feature.id} className={styles.featureItem}>
                      <Icon style={{ color: feature.color }} />
                      <span>{feature.title}</span>
                    </div>
                  );
                })}

                <div className={styles.featureItem}>
                  <FiMonitor />
                  <span>Full Controller Support</span>
                </div>

                <div className={styles.featureItem}>
                  <AiFillTrophy />
                  <span>Steam Achievements</span>
                </div>
              </div>
            </div>

            <div className={styles.languagesCard}>
              <div className={styles.languagesSection}>
                <h4>SUPPORTED LANGUAGES</h4>

                <div className={styles.languageTable}>
                  <div
                    className={`${styles.languageRow} ${styles.languageHeader}`}
                  >
                    <span>Language</span>
                    <span>Audio</span>
                    <span>Subtitles</span>
                  </div>

                  {game.languages.map((language) => (
                    <div className={styles.languageRow} key={language.code}>
                      <span>{language.name}</span>
                      <span className={styles.languageSupport}>
                        {language.audio && <FiCheck aria-label='Supported' />}
                      </span>
                      <span className={styles.languageSupport}>
                        {language.subtitles && (
                          <FiCheck aria-label='Supported' />
                        )}
                      </span>
                    </div>
                  ))}
                </div>

                <button type='button' className={styles.viewLanguages}>
                  View all 19 supported languages
                </button>
              </div>
            </div>

            <section className={styles.contentRatingCard}>
              <div className={styles.ratingMark}>
                <strong>{game.contentRating.rating}</strong>
                <span>{game.contentRating.organization}</span>
              </div>

              <div className={styles.ratingDetails}>
                <h2>Mature Content Rating</h2>
                <p>{game.contentRating.description}</p>
                <div className={styles.ratingDescriptors}>
                  {game.contentRating.descriptors.map((descriptor) => (
                    <span key={descriptor}>{descriptor}</span>
                  ))}
                </div>
              </div>

              <span className={styles.minimumAge}>
                {game.contentRating.minimumAge}+
              </span>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default GamesPage;
