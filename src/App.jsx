import { useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "./firebase";
import Notes from "./Notes";

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState("");

  useEffect(
    () =>
      onAuthStateChanged(auth, (u) => {
        setUser(u);
        setChecking(false);
      }),
    []
  );

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const action = isSignup ? createUserWithEmailAndPassword : signInWithEmailAndPassword;
      await action(auth, email, password);
      setPassword("");
    } catch (err) {
      setError(err.code);
    }
  }

  if (checking) return <p>Loading...</p>;

  if (user) {
    return (
      <main>
        <h1>My Notes</h1>
        <p>Logged in: {user.email}</p>
        <button onClick={() => signOut(auth)}>Logout</button>
        <Notes user={user} />
      </main>
    );
  }

  return (
    <main>
      <h1>{isSignup ? "Sign up" : "Login"}</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password (6+)" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <button>{isSignup ? "Sign up" : "Login"}</button>
      </form>
      {error && <p>{error}</p>}
      <button onClick={() => setIsSignup(!isSignup)}>
        {isSignup ? "Already have an account? Login" : "New user? Sign up"}
      </button>
    </main>
  );
}