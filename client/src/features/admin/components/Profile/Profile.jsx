import {} from 'react-router-dom';
import './profile.css';

const Profile = ({ user }) => {
  
  return (
    <div className="profile_container">
      <div className="profile_card">
        <div className="profile_avatar">
          {user.UserName ? user.UserName.charAt(0).toUpperCase() : "U"}
        </div>
        <h2 className="profile_name">{user.UserName}</h2>
        <p className="profile_email">{user.Email}</p>

        <div className="profile_details">
          <p><span>Gender:</span> {user.Gender}</p>
          <p><span>Role:</span> {user.Role =="seller" ? "Seller" : "User"}</p>
        </div>
      </div>
     
    </div>
  );
};

export default Profile;
