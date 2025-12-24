// ** Styles Import
import styles from "./index.module.scss";

// ** Another import
import NoteEditor from "../Notes";
import KnowledgeGraph from "../KnowledgeGraph";
import { useMemo, useState } from "react";
import { parseNote } from "../Notes/ultils/noteParser";
import { generateGraph } from "../KnowledgeGraph/ultils/graphGenerator";

export default function Home() {
  // ** State
  const [note, setNote] = useState<string>("");

  // ** Function
  const graphData = useMemo(() => {
    const parsed = parseNote(note);
    return generateGraph(parsed);
  }, [note]);


  return (
    <div className={styles.homeContainer}>
      <div className={styles.homeContainer__note}>
        <NoteEditor
          value={note}
          onChange={(v) => {
            setNote(v);
          }}
        />
      </div>

      <div className={styles.homeContainer__graph}>
        <KnowledgeGraph graphData={graphData} />
      </div>
    </div>
  );
}
