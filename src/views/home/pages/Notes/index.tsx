// ** Styles Import
import styles from "./index.module.scss";

export default function NoteEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className={styles.editorWrapper}>
      <div className={styles.editorTitle}>Notes</div>

      <textarea
        className={styles.textarea}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={`# Frontend

Học **HTML** → **CSS** → **JavaScript**
Sau đó là **React** và **State Management**`}
      />
    </div>
  );
}
