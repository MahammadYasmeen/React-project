import { useNavigate } from "react-router-dom";

export default function Profile() {
  const nav = useNavigate();

  return (
    <div className="container">
      <h2>Account Settings</h2>

      <div className="profile">
        <img src="https://i.pravatar.cc/120" alt="user" />
        <div>
          <h3>Marry Doe</h3>
          <p>marry@gmail.com</p>
        </div>
      </div>
 <p className="bio">
        Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam
        nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat.</p>
    </div>
  );
}
