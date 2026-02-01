import { useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();

  return (
    <div className="container">
      <h2>Create your</h2><h2> PopX account</h2>

      <input placeholder="Full Name*" />
      <input placeholder="Phone Number*" />
      <input placeholder="Email Address*" />
      <input type="password" placeholder="Password*" />
      <input placeholder="Company Name*"/>
<div className="radio-group">
  <p>Are you an Agency?</p>

  <label className="radio">
    <input type="radio" name="agency" />
    <span>Yes</span>
  </label>

  <label className="radio">
    <input type="radio" name="agency" />
    <span>No</span>
  </label>
</div>


      <button className="btn primary" onClick={() => nav("/profile")}>
        Create Account
      </button>
    </div>
  );
}