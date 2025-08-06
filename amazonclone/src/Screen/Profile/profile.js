import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../../redux/actions/actions";
import { auth } from "../../firebase"; // Assuming Firebase is configured
import "./profile.css";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    zip: "",
    photo: null
  });

  const [preview, setPreview] = useState(null);
  const [errors, setErrors] = useState({});

  // Prefill email from Firebase
  useEffect(() => {
    if (auth.currentUser?.email) {
      setUser((prev) => ({ ...prev, email: auth.currentUser.email }));
    }
  }, []);

  // Input change handler
  const handleInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUser({ ...user, photo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  // Validation function
  const validateForm = () => {
    let newErrors = {};
    if (!user.name.trim()) newErrors.name = "Name is required";
    if (!user.phone.match(/^\d{10}$/)) newErrors.phone = "Phone must be 10 digits";
    if (!user.zip.match(/^\d{6}$/)) newErrors.zip = "Zip must be 6 digits";
    if (!user.email.includes("@")) newErrors.email = "Enter a valid email";
    return newErrors;
  };

  // Save and update Redux
  const handleSave = () => {
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    dispatch(updateProfile({ ...user, photo: preview }));
    navigate("/home");
  };

  return (
    <div className="profile-container">
      <h2>Update Your Profile</h2>
      <div className="profile-form">

        <div className="form-group">
          <label>Name:</label>
          <input type="text" name="name" value={user.name} onChange={handleInputChange} />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input type="email" name="email" value={user.email} onChange={handleInputChange} readOnly />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input type="text" name="phone" value={user.phone} onChange={handleInputChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label>Address:</label>
          <input type="text" name="address" value={user.address} onChange={handleInputChange} />
        </div>

        <div className="form-group">
          <label>City:</label>
          <input type="text" name="city" value={user.city} onChange={handleInputChange} />
        </div>

        <div className="form-group">
          <label>State:</label>
          <input type="text" name="state" value={user.state} onChange={handleInputChange} />
        </div>

        <div className="form-group">
          <label>Country:</label>
          <input type="text" name="country" value={user.country} onChange={handleInputChange} />
        </div>

        <div className="form-group">
          <label>Zip Code:</label>
          <input type="text" name="zip" value={user.zip} onChange={handleInputChange} />
          {errors.zip && <span className="error">{errors.zip}</span>}
        </div>

        <div className="form-group">
          <label>Upload Photo:</label>
          <input type="file" accept="image/*" onChange={handlePhotoUpload} />
          {preview && <img src={preview} alt="Profile Preview" className="profile-preview" />}
        </div>

        <button className="save-btn" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
};

export default ProfilePage;
