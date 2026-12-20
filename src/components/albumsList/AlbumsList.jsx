import { useCallback, useEffect, useState } from "react";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import Spinner from "react-spinner-material";
import { toast } from "react-toastify";

import { db } from "../../firebase";
import { AlbumForm } from "../albumForm/AlbumForm";
import { ImagesList } from "../imagesList/ImagesList";
import styles from "./albumsList.module.css";

const albumCovers = [
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
  "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=600",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600",
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=600",
];

export const AlbumsList = () => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [albumAddLoading, setAlbumAddLoading] = useState(false);
  const [showAlbumForm, setShowAlbumForm] = useState(false);
  const [selectedAlbum, setSelectedAlbum] = useState(null);

  const getAlbums = useCallback(async () => {
    setLoading(true);

    try {
      const snapshot = await getDocs(collection(db, "albums"));

      let albumData = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      const firstAlbumExists = albumData.some(
        (album) => album.name?.toLowerCase() === "first",
      );

      if (!firstAlbumExists) {
        const firstAlbumRef = doc(db, "albums", "first");

        await setDoc(firstAlbumRef, {
          name: "first",
          createdAt: serverTimestamp(),
        });

        albumData.push({
          id: "first",
          name: "first",
        });
      }

      setAlbums(albumData);
    } catch (error) {
      console.error("Unable to load albums:", error);
      toast.error("Unable to load albums. Please check Firebase.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAlbums();
  }, [getAlbums]);

  const handleAddAlbum = async (albumName) => {
    if (!albumName?.trim()) {
      toast.error("Please enter an album name.");
      return false;
    }

    setAlbumAddLoading(true);

    try {
      await addDoc(collection(db, "albums"), {
        name: albumName.trim(),
        createdAt: serverTimestamp(),
      });

      toast.success("Album created successfully!");

      await getAlbums();
      setShowAlbumForm(false);

      return true;
    } catch (error) {
      console.error("Unable to create album:", error);
      toast.error("Unable to create album.");
      return false;
    } finally {
      setAlbumAddLoading(false);
    }
  };

  if (selectedAlbum) {
    return (
      <ImagesList album={selectedAlbum} onBack={() => setSelectedAlbum(null)} />
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>YOUR PERSONAL SPACE</p>
          <h1>Every picture tells a story.</h1>
          <p className={styles.subtitle}>
            Keep your favorite memories organized, beautiful, and always within
            reach.
          </p>
        </div>

        <div className={styles.heroIcon}>📸</div>
      </div>

      <div className={styles.sectionHeader}>
        <div>
          <h2>My Albums</h2>
          <p>{albums.length} collections of memories</p>
        </div>

        <button
          className={`${styles.addButton} ${
            showAlbumForm ? styles.cancelButton : ""
          }`}
          onClick={() => setShowAlbumForm((prev) => !prev)}
        >
          {showAlbumForm ? "✕ Cancel" : "+ Add album"}
        </button>
      </div>

      {showAlbumForm && (
        <AlbumForm
          loading={albumAddLoading}
          onAdd={handleAddAlbum}
          onCancel={() => setShowAlbumForm(false)}
        />
      )}

      {loading ? (
        <div className={styles.loader}>
          <Spinner color="#6366f1" radius={35} />
          <p>Loading your memories...</p>
        </div>
      ) : albums.length === 0 ? (
        <div className={styles.emptyState}>
          <div>🖼️</div>
          <h3>No albums yet</h3>
          <p>Create your first album and start collecting memories.</p>
          <button onClick={() => setShowAlbumForm(true)}>
            Create your first album
          </button>
        </div>
      ) : (
        <div className={styles.albumsGrid}>
          {albums.map((album, index) => (
            <button
              type="button"
              key={album.id}
              className={styles.albumCard}
              onClick={() => setSelectedAlbum(album)}
            >
              <div className={styles.coverWrapper}>
                <img
                  className={styles.coverImage}
                  src={
                    album.coverUrl || albumCovers[index % albumCovers.length]
                  }
                  alt={album.name}
                  loading="lazy"
                />

                <div className={styles.coverOverlay}>
                  <span>Open album ↗</span>
                </div>
              </div>

              <div className={styles.albumInfo}>
                <div>
                  <h3>{album.name}</h3>
                  <p>Photo collection</p>
                </div>

                <span className={styles.albumArrow}>→</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
