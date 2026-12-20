import styles from "./imageList.module.css";
import { useState, useRef, useEffect, useCallback } from "react";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";

import Spinner from "react-spinner-material";
import { toast } from "react-toastify";

import { db } from "../../firebase";
import { ImageForm } from "../imageForm/ImageForm";
import { Carousel } from "../carousel/Carousel";

export const ImagesList = ({ album, onBack }) => {
  const albumId = album?.id;
  const albumName = album?.name || "Album";

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imgLoading, setImgLoading] = useState(false);

  const [searchIntent, setSearchIntent] = useState(false);
  const [searchText, setSearchText] = useState("");

  const [addImageIntent, setAddImageIntent] = useState(false);
  const [updateImageIntent, setUpdateImageIntent] = useState(null);

  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const [activeHoverImageIndex, setActiveHoverImageIndex] = useState(null);

  const searchInput = useRef(null);

  // Fetch images from the selected album's subcollection
  const getImages = useCallback(async () => {
    if (!albumId) {
      setImages([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    try {
      const imagesRef = collection(db, "albums", albumId, "images");

      const snapshot = await getDocs(imagesRef);

      const imageData = snapshot.docs.map((item) => ({
        id: item.id,
        ...item.data(),
      }));

      console.log("Fetched images:", imageData);
      setImages(imageData);
    } catch (error) {
      console.error("Unable to load images:", error);
      toast.error("Unable to load images.");
    } finally {
      setLoading(false);
    }
  }, [albumId]);

  useEffect(() => {
    getImages();
  }, [getImages]);

  // Add a new image
  const handleAdd = async ({ title, url }) => {
    try {
      const imagesRef = collection(db, "albums", albumId, "images");

      const result = await addDoc(imagesRef, {
        title,
        url,
        created: serverTimestamp(),
      });

      const newImage = {
        id: result.id,
        title,
        url,
      };

      setImages((prev) => [newImage, ...prev]);

      setSearchText("");
      setSearchIntent(false);

      console.log("Added image:", newImage);
    } catch (error) {
      console.error("Error adding image:", error);
    }
  };

  // Update an existing image
  const handleUpdate = async ({ id, title, url }) => {
    if (!id || !title?.trim() || !url?.trim()) {
      toast.error("Please enter valid image details.");
      return false;
    }

    setImgLoading(true);

    try {
      const imageRef = doc(db, "albums", albumId, "images", id);

      await updateDoc(imageRef, {
        title: title.trim(),
        url: url.trim(),
      });

      // Update local state immediately
      setImages((prev) =>
        prev.map((image) =>
          image.id === id ? { ...image, title, url } : image,
        ),
      );

      // Ensure the updated image is not hidden by search
      setSearchText("");
      setSearchIntent(false);

      setUpdateImageIntent(null);

      toast.success("Image updated successfully!");

      return true;
    } catch (error) {
      console.error("Unable to update image:", error);
      toast.error("Unable to update image. Please try again.");
      return false;
    } finally {
      setImgLoading(false);
    }
  };

  // Delete an image
  const handleDelete = async (e, id) => {
    e.stopPropagation();

    try {
      await deleteDoc(doc(db, "albums", albumId, "images", id));

      setImages((prev) => prev.filter((image) => image.id !== id));

      setActiveImageIndex(null);

      toast.success("Image deleted successfully!");
    } catch (error) {
      console.error("Unable to delete image:", error);
      toast.error("Unable to delete image.");
    }
  };

  // Open carousel
  const handleImageClick = (image) => {
    const index = images.findIndex((item) => item.id === image.id);

    setActiveImageIndex(index);
  };

  // Next image
  const handleNext = () => {
    setActiveImageIndex((prev) =>
      prev === null ? 0 : (prev + 1) % images.length,
    );
  };

  // Previous image
  const handlePrev = () => {
    setActiveImageIndex((prev) =>
      prev === null ? 0 : (prev - 1 + images.length) % images.length,
    );
  };

  // Close carousel
  const handleCancel = () => {
    setActiveImageIndex(null);
  };

  // Toggle search
  const handleSearchClick = () => {
    if (searchIntent) {
      setSearchText("");
      setSearchIntent(false);
    } else {
      setSearchIntent(true);

      setTimeout(() => {
        searchInput.current?.focus();
      }, 0);
    }
  };

  // Search images locally
  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  // Filter images
  const filteredImages = images.filter((image) =>
    image.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <>
      {/* Add or update image form */}
      {(addImageIntent || updateImageIntent) && (
        <ImageForm
          loading={imgLoading}
          albumName={albumName}
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          updateIntent={updateImageIntent}
          onCancel={() => {
            setAddImageIntent(false);
            setUpdateImageIntent(null);
          }}
        />
      )}

      {/* Image carousel */}
      {activeImageIndex !== null && images[activeImageIndex] && (
        <Carousel
          title={images[activeImageIndex].title}
          url={images[activeImageIndex].url}
          onNext={handleNext}
          onPrev={handlePrev}
          onCancel={handleCancel}
        />
      )}

      {/* Header */}
      <div className={styles.top}>
        <span onClick={onBack} role="button" aria-label="back">
          <img src="/assets/back.png" alt="back" />
        </span>

        <h3>Images in {albumName}</h3>

        {/* Search */}
        <div className={styles.search}>
          {searchIntent && (
            <input
              placeholder="Search..."
              value={searchText}
              onChange={handleSearch}
              ref={searchInput}
              autoFocus
            />
          )}

          <img
            onClick={handleSearchClick}
            src={!searchIntent ? "/assets/search.png" : "/assets/clear.png"}
            alt="clear"
          />
        </div>

        {/* Add image button */}
        {!updateImageIntent && (
          <button
            className={addImageIntent ? styles.active : ""}
            onClick={() => setAddImageIntent((prev) => !prev)}
          >
            {addImageIntent ? "Cancel" : "Add image"}
          </button>
        )}

        {/* Cancel update */}
        {updateImageIntent && (
          <button
            className={styles.active}
            onClick={() => setUpdateImageIntent(null)}
          >
            Cancel
          </button>
        )}
      </div>

      {/* Loading */}
      {loading ? (
        <div className={styles.loader}>
          <Spinner color="#0077ff" />
        </div>
      ) : (
        <>
          {/* Empty state */}
          {images.length === 0 && (
            <div className={styles.emptyState}>
              <h3>No images found in the album.</h3>
              <p>Click Add image to upload your first memory.</p>
            </div>
          )}

          {/* Search empty state */}
          {images.length > 0 && filteredImages.length === 0 && (
            <div className={styles.emptyState}>
              <h3>No matching images found.</h3>
            </div>
          )}

          {/* Images grid */}
          <div className={styles.imageList}>
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className={styles.image}
                onMouseEnter={() => setActiveHoverImageIndex(image.id)}
                onMouseLeave={() => setActiveHoverImageIndex(null)}
                onClick={() => handleImageClick(image)}
              >
                {/* Update button */}
                <button
                  type="button"
                  className={`${styles.update} ${
                    activeHoverImageIndex === image.id ? styles.active : ""
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddImageIntent(false);
                    setUpdateImageIntent(image);
                  }}
                >
                  <img src="/assets/edit.png" alt="update" />
                </button>

                {/* Delete button */}
                <button
                  type="button"
                  className={`${styles.delete} ${
                    activeHoverImageIndex === image.id ? styles.active : ""
                  }`}
                  onClick={() => handleDelete(image.id)}
                >
                  <img src="/assets/trash-bin.png" alt="delete" />
                </button>

                {/* Image */}
                <img key={image.id} src={image.url} alt={image.title} />

                <span>{image.title?.substring(0, 20)}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
};
