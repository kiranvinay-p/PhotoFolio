import styles from "./navbar.module.css";

export const Navbar = () => {
  const goHome = () => {
    window.location.assign("/");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      goHome();
    }
  };

  return (
    <header className={styles.navbar}>
      <div
        className={styles.logo}
        onClick={goHome}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label="PhotoFolio home"
      >
        <span className={styles.logoMark} aria-hidden="true">
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="3"
              y="3"
              width="42"
              height="42"
              rx="13"
              fill="currentColor"
            />
            <path
              d="M14 18.5H18L20.5 15H27.5L30 18.5H34C35.1 18.5 36 19.4 36 20.5V32C36 33.1 35.1 34 34 34H14C12.9 34 12 33.1 12 32V20.5C12 19.4 12.9 18.5 14 18.5Z"
              stroke="white"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="25.5" r="5" stroke="white" strokeWidth="2" />
            <circle cx="32" cy="21.5" r="1.2" fill="white" />
          </svg>
        </span>

        <span className={styles.brandName}>
          Photo<span className={styles.brandAccent}>Folio</span>
        </span>

        <span className={styles.brandTagline}>YOUR MOMENTS. YOUR STORY.</span>
      </div>
    </header>
  );
};
