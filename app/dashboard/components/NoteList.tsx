"use client";

import styles from "../dashboard.module.css";
import { useState } from "react";

interface NoteData {
  title: string,
  content: string,
  uid: string
}
interface Note extends NoteData {
  id: string
}

export default function NoteList() {
  const [notes, setNotes] = useState<Note[]>([])

  return (
    <div className={styles.noteList}>

    </div>
  )
}