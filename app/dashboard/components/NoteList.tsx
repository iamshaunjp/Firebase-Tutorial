"use client";

import styles from "../dashboard.module.css";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, deleteDoc, doc, onSnapshot, query, where } from "firebase/firestore";
import { Trash2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface NoteData {
  title: string,
  content: string,
  uid: string
}
interface Note extends NoteData {
  id: string
}

export default function NoteList() {
  const { user } = useAuth()
  const [notes, setNotes] = useState<Note[]>([])

  const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'notes', id))
    }
    catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const q = query(collection(db, 'notes'), where('uid', '==', user?.uid))

    const unsub = onSnapshot(q, snapshot => {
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
          <div className={styles.noteCardFooter}>
            <button className={styles.deleteButton} onClick={() => handleDelete(note.id)}>
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}