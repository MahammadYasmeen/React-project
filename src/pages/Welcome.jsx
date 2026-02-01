import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();

  return (
    <div className="container bottom">
      <h1>Welcome to PopX</h1>
      <p>Lorem ipsum dolor sit amet,</p>
      <p> consectetur adipiscing elit.</p>
      <button className="btn primary" onClick={() => nav("/signup")}>
        Create Account
      </button>

      <button className="btn light" onClick={() => nav("/login")}>
        Already Registered? Login
      </button>
    </div>
  );
}