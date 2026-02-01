
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();

  return (
    <div className="container">
      <h2>Signin to your</h2>
        <h2> PopX account</h2>
        <p>Lorem ipsum dolor sit amet,</p>
        <p>consectetur adipiscing elit,</p>
      
      <input placeholder=" Enter Email Address" />
      <input type="password" placeholder="Password" />

      <button className="btn primary" onClick={() => nav("/profile")}>
        Login
      </button>
    </div>
  );
}
