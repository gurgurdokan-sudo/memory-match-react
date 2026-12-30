import cardBackImage from '../assets/card-back.webp';
import styles from './Card.module.css';

type CardProps = {
  cardFrontImagePath: string;
  isFlippend: boolean; // 反転
  isMatched: boolean; // マッチ済み
  onClick: () => void;
};

export default function Card({
  cardFrontImagePath,
  isFlippend,
  isMatched,
  onClick,
}: CardProps) {
  const showCard = isFlippend || isMatched;

  return (
    <button
      type="button"
      className={`${styles.card} ${showCard ? styles.isFaced : ''} ${
        isMatched ? styles.isMatched : ''
      }`}
      onClick={onClick}
      disabled={isMatched}
    >
      <div className={styles.innerImage}>
        {/* 裏面 */}
        <div className={styles.cardBack}>
          <img src={cardBackImage} alt="カードの裏面" />
        </div>

        {/* 表面 */}
        <div className={styles.cardFront}>
          <img src={cardFrontImagePath} alt="カードの表面" />
        </div>
      </div>
    </button>
  );
}