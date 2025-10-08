import React from "react";
import styles from "./ImageCard.module.css";

export default function ImageCard({ image, onClick }) {
  return (
    <li className={styles.card} onClick={() => onClick(image)}>
      <img
        src={image.urls.small}
        alt={image.alt_description || "Unsplash Görseli"}
        className={styles.image}
        loading="lazy"
      />
    </li>
  );
}
