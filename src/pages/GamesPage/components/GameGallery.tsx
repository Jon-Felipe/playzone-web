import { useState } from 'react';

import type { Game } from '../../../types/game';
import styles from '../GamesPage.module.css';

interface GameGalleryProps {
  game: Game;
}

function GameGallery({ game }: GameGalleryProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const selectedImage = game.gallery[selectedImageIndex];

  return (
    <div className={styles.gallerySection}>
      <div className={styles.imagePreview}>
        <img
          src={selectedImage?.src || game.coverImage}
          alt={selectedImage?.alt || game.title}
        />
        <div className={styles.imageGradient} />
      </div>

      <div className={styles.thumbnailGallery}>
        {game.gallery.map((item, index) => (
          <button
            type="button"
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
  );
}

export default GameGallery;
