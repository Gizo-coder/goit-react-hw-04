
import styles from "./ErrorMessage.module.css";

export default function ErrorMessage({ message = "An Error is Occured!" }) {
  return (
    <div className={styles.error}>
      <p>⚠️ {message}</p>
    </div>
  );
}
