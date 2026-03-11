import styles from "./card.module.css";

export default function Card({imgSrc,venueName,}: {imgSrc?: string,venueName?: string,description?: string}) {
  return (
    <div className={styles.card}>
      <img src={imgSrc} alt="venue" />

      <div className={styles.cardBody}>
        <h2>{venueName}</h2>
      </div>
    </div>
  );
}