import { useState, useEffect } from "react";
import { getFirestore, collection, addDoc, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { auth } from "./firebase";

const db = getFirestore(auth.app);

export default function Notes({ user }) {
  const [notes, setNotes] = useState([]);
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(
    () =>
      onSnapshot(
        collection(db, "users", user.uid, "notes"),
        (snap) => setNotes(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
        (err) => setError(err.code)
      ),
    [user.uid]
  );

  async function addNote(e) {
    e.preventDefault();
    if (!subject.trim() || !text.trim()) return;
    try {
      await addDoc(collection(db, "users", user.uid, "notes"), { subject, text });
      setText("");
    } catch (err) {
      setError(err.code);
    }
  }

  return (
    <>
      <form onSubmit={addNote}>
        <input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <textarea placeholder="Note" value={text} onChange={(e) => setText(e.target.value)} />
        <button>Save</button>
      </form>
      {error && <p>{error}</p>}
      {notes.map((n) => (
        <div key={n.id}>
          <h3>{n.subject}</h3>
          <p>{n.text}</p>
          <button onClick={() => deleteDoc(doc(db, "users", user.uid, "notes", n.id))}>Delete</button>
        </div>
      ))}
    </>
  );
}