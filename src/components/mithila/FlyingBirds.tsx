import styles from './FlyingBirds.module.css';

// Negative delays start each bird partway across the sky
const BIRDS = [
  { top: 60, width: 54, delay: -14 },
  { top: 112, width: 36, delay: -17 },
  { top: 84, width: 30, delay: -36 },
];

/** Three birds that cross the nearest positioned ancestor. */
export default function FlyingBirds() {
  return (
    <div aria-hidden="true">
      {BIRDS.map((bird) => (
        <div key={bird.top} className={styles.bird} style={{ top: bird.top, width: bird.width, animationDelay: `${bird.delay}s` }}>
          <img src="/mithila/lake/bird.svg" alt="" />
        </div>
      ))}
    </div>
  );
}
