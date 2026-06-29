"use client";

import styles from "../dashboard.module.css";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { Trash2 } from "lucide-react";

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

  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'notes'), snapshot => {
      const documents = snapshot.docs.map(doc => {
        return {
          id: doc.id,
          ...doc.data() as NoteData
        }
      })
       setNotes(documents)
    })

    return unsub
  }, [])

  return (
    <div className={styles.noteList}>
      {notes.map(note => (
        <div key={note.id} className={styles.noteCard}>
          <h3 className={styles.noteCardTitle}>{note.title}</h3>
          <p className={styles.noteCardContent}>{note.content}</p>

          {/* delete button */}
          <div className={styles.noteCardFooter}>
            <button className={styles.deleteButton}>
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}