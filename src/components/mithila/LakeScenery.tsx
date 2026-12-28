import FlyingBirds from './FlyingBirds';
import styles from './LotusLake.module.css';

const ART = '/mithila/lake';

const Art = ({ name, className }: { name: string; className: string }) => (
  <div className={className}>
    <img src={`${ART}/${name}.svg`} alt="" loading="lazy" draggable={false} className="block w-full" />
  </div>
);

/** The sun with its Mithila face. Place it inside an element with the lake's `sun` class. */
export function LakeSun() {
  return (
    <>
      <img src={`${ART}/sun-rays.svg`} alt="" draggable={false} className={styles.rays} />
      <img src={`${ART}/sun-disc.svg`} alt="" draggable={false} />
      <img src="/mithila/sun-face.svg" alt="" draggable={false} className={styles.face} />
    </>
  );
}

/** Birds, water, storks and lotuses. Place it inside an element with the lake's `scene` class. */
export function LakeScenery() {
  return (
    <div aria-hidden="true" className="pointer-events-none">
      <div className={styles.birds}>
        <FlyingBirds />
      </div>
      <div className={styles.water}>
        <div className={styles.waves} style={{ backgroundImage: `url(${ART}/waves-a.svg)` }} />
        <div className={styles.waves} style={{ backgroundImage: `url(${ART}/waves-b.svg)` }} />
      </div>
      <Art name="reeds-left" className={`${styles.reeds} ${styles.reedsLeft}`} />
      <Art name="reeds-right" className={`${styles.reeds} ${styles.reedsRight}`} />
      <Art name="stork-pink" className={`${styles.stork} ${styles.storkLeft}`} />
      <Art name="stork-tall" className={`${styles.stork} ${styles.storkRight}`} />
      <div className={styles.shallows} />
      <Art name="lotus-pink" className={`${styles.lotus} ${styles.lotusLeft}`} />
      <Art name="lotus-pink" className={`${styles.lotus} ${styles.lotusRight}`} />
      <Art name="lotus-gold" className={`${styles.lotus} ${styles.lotusGold}`} />
    </div>
  );
}
