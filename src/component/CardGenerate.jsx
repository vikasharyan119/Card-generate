import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Calendar } from 'lucide-react';


export default function CardGenerator() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    profession: '',
    dateOfBirth: '',
    bio: '',
    profilePhoto: null
  });

  const [showCard, setShowCard] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData(prev => ({ ...prev, profilePhoto: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (formData.fullName && formData.email) {
      setShowCard(true);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      address: '',
      profession: '',
      dateOfBirth: '',
      bio: '',
      profilePhoto: null
    });
    setShowCard(false);
  };

  return (
    <div className="container">
      <h1 className="header">Card Generator</h1>
      <div className="grid">
        {/* Form Section */}
        <div className="form">
          <h2 className="sub-header"><User size={18} /> Personal Information</h2>

          <label>Profile Photo</label>
          <input type="file" accept="image/*" onChange={handlePhotoUpload} />
          <br />

          <label>Full Name *</label>
          <input name="fullName" value={formData.fullName} onChange={handleInputChange} />

          <label>Email *</label>
          <input name="email" type="email" value={formData.email} onChange={handleInputChange} />

          <label>Phone Number</label>
          <input name="phone" value={formData.phone} onChange={handleInputChange} />

          <label>Address</label>
          <input name="address" value={formData.address} onChange={handleInputChange} />

          <label>Profession</label>
          <input name="profession" value={formData.profession} onChange={handleInputChange} />

          <label>Date of Birth</label>
          <input name="dateOfBirth" type="date" value={formData.dateOfBirth} onChange={handleInputChange} />

          <label>Bio</label>
          <textarea name="bio" rows="3" value={formData.bio} onChange={handleInputChange}></textarea>

          <div className="button-group">
            <button onClick={handleSubmit}>Generate Card</button>
            <button onClick={resetForm} className="secondary">Reset</button>
          </div>
        </div>

        {/* Preview Section */}
        <div className="card">
          <h2 className="sub-header">Card Preview</h2>
          {showCard ? (
            <div className="preview">
              <div className="avatar">
                {formData.profilePhoto
                  ? <img src={formData.profilePhoto} alt="Profile" />
                  : <User size={32} />}
              </div>
              <h3>{formData.fullName}</h3>
              {formData.profession && <p><Briefcase size={14} /> {formData.profession}</p>}
              <p><Mail size={14} /> {formData.email}</p>
              {formData.phone && <p><Phone size={14} /> {formData.phone}</p>}
              {formData.address && <p><MapPin size={14} /> {formData.address}</p>}
              {formData.dateOfBirth && <p><Calendar size={14} /> {formData.dateOfBirth}</p>}
              {formData.bio && <p className="bio">{formData.bio}</p>}
            </div>
          ) : (
            <div className="placeholder">
              <User size={48} />
              <p>Fill out the form to generate your card</p>
              <small>Name and email are required</small>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
