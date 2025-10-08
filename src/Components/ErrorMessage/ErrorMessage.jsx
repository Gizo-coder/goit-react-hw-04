import React from "react";
import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({ message = "Bir hata oluştu!" }) {
  return (
    <div className={styles.error}>
      <p>⚠️ {message}</p>
    </div>
  );
}
