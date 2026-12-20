import styles from "./carousel.module.css";

export const Carousel = ({ onNext, onPrev, onCancel, url, title }) => (
  <div
    className={styles.carousel}
    role="dialog"
    aria-modal="true"
    aria-label="Image viewer"
    onClick={onCancel}
  >
    <button type="button" aria-label="Close" onClick={onCancel}>
      ×
    </button>
    <button
      type="button"
      aria-label="Previous image"
      onClick={(event) => {
        event.stopPropagation();
        onPrev();
      }}
    >
      ‹
    </button>
    <img src={url} alt={title} onClick={(event) => event.stopPropagation()} />
    <button
      type="button"
      aria-label="Next image"
      onClick={(event) => {
        event.stopPropagation();
        onNext();
      }}
    >
      ›
    </button>
  </div>
);
