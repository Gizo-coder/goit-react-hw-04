import React from "react";
import styles from "./ImageGallery.module.css";
import ImageCard from "../ImageCard/ImageCard";

export default function ImageGallery({ images }) {
  if (!images.length) {
    return <p className={styles.empty}>Henüz sonuç yok. Arama yapmayı deneyin 🔍</p>;
  }

  return (
    <ul className={styles.gallery}>
      {images.map((image) => (
        <ImageCard key={image.id} image={image} />
      ))}
    </ul>
  );
}
