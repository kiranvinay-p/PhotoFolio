import styles from "./imageForm.module.css";
import { useEffect, useState } from "react";

export const ImageForm = ({
  loading,
  albumName,
  onAdd,
  onUpdate,
  updateIntent,
  onCancel,
}) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (updateIntent) {
      onAdd;
      setTitle(updateIntent.title || "");
      setUrl(updateIntent.url || "");
    } else {
      setTitle("");
      setUrl("");
    }
  }, [updateIntent]);

  const handleClear = () => {
    if (updateIntent) {
      setTitle(updateIntent.title || "");
      setUrl(updateIntent.url || "");
    } else {
      setTitle("");
      setUrl("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !url.trim()) {
      return;
    }

    if (updateIntent) {
      await onUpdate({
        id: updateIntent.id,
        title: title.trim(),
        url: url.trim(),
      });
    } else {
      await onAdd({
        title: title.trim(),
        url: url.trim(),
      });
    }
  };

  return (
    <div className={styles.imageForm}>
      <span>
        {updateIntent
          ? `Update image ${updateIntent.title}`
          : `Add image to ${albumName}`}
      </span>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          required
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
        />

        <input
          type="url"
          required
          placeholder="Image URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
        />

        <div className={styles.actions}>
          <button type="button" onClick={onCancel} disabled={loading}>
            Cancel
          </button>

          <button type="button" onClick={handleClear} disabled={loading}>
            Clear
          </button>

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : updateIntent ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
};
