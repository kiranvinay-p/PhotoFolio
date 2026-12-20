import { useRef } from "react";
import styles from "./albumForm.module.css";

export const AlbumForm = ({ loading = false, onAdd, onCancel }) => {
  const albumNameInput = useRef(null);

  const handleClear = () => {
    if (albumNameInput.current) albumNameInput.current.value = "";
    albumNameInput.current?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const name = albumNameInput.current?.value.trim();
    if (!name) return;
    const success = await onAdd(name);
    if (success) handleClear();
  };

  return (
    <section className={styles.albumForm}>
      <span>Create an album</span>
      <form onSubmit={handleSubmit}>
        <input
          required
          placeholder="Album Name"
          aria-label="Album Name"
          ref={albumNameInput}
        />
        <button
          type="button"
          onClick={() => {
            handleClear();
            onCancel?.();
          }}
        >
          Cancel
        </button>
        <button type="button" onClick={handleClear} disabled={loading}>
          Clear
        </button>
        <button type="submit" disabled={loading}>
          Create an album
        </button>
      </form>
    </section>
  );
};
