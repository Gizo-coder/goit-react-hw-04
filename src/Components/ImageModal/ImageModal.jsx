import React from "react";
import ReactModal from "react-modal";
import styles from "./ImageModal.module.css";

ReactModal.setAppElement("#root");

export default function ImageModal({ isOpen, onClose, image }) {
  if (!image) return null;

  return (
    <ReactModal
      isOpen={isOpen}
      onRequestClose={onClose}
      overlayClassName={styles.overlay}
      className={styles.modal}
      shouldCloseOnOverlayClick={true}
    >
      <img
        src={image.urls.regular}
        alt={image.alt_description || "Büyük Görsel"}
        className={styles.image}
      />
      <div className={styles.info}>
        <p><strong>Yazar:</strong> {image.user.name}</p>
        <p><strong>Beğeni:</strong> ❤️ {image.likes}</p>
        {image.description && <p><strong>Açıklama:</strong> {image.description}</p>}
      </div>
      <button onClick={onClose} className={styles.closeBtn}>Kapat ✖</button>
    </ReactModal>
  );
}
