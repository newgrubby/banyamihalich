import { steamSchedule } from '@/lib/content';
import { ArrowIcon } from './Icons';
import styles from './SteamSchedule.module.css';

export default function SteamSchedule() {
  return (
    <section className={`section ${styles.section}`} id="steam-schedule" aria-labelledby="steam-schedule-title">
      <div className="shell">
        <div className={styles.panel}>
          <div className={styles.content}>
            <span className={styles.eyebrow} data-reveal>
              {steamSchedule.eyebrow}
            </span>

            <h2 className={styles.title} id="steam-schedule-title" data-reveal>
              {steamSchedule.title}
            </h2>

            <p className={styles.text} data-reveal>
              {steamSchedule.text}
            </p>

            <p className={styles.note} data-reveal>
              {steamSchedule.note}
            </p>

            <div className={styles.action} data-reveal>
              <a
                className="btn btn--primary btn--wide"
                href={steamSchedule.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {steamSchedule.cta}
                <ArrowIcon />
              </a>
            </div>
          </div>

          <figure className={styles.media} data-reveal>
            <img
              className={styles.image}
              src={steamSchedule.image}
              alt={steamSchedule.imageAlt}
              width={1600}
              height={1043}
              loading="lazy"
              decoding="async"
            />
            <span className={styles.imageShade} aria-hidden="true" />
          </figure>
        </div>
      </div>
    </section>
  );
}
