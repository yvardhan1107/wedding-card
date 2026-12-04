import React from 'react';

export default function CouplePhotoSpot() {
  return (
    <div className="photo-spot-wrapper">
      <div className="photo-arch-frame">
        <img
          src="/couple-photo.jpg"
          alt="Dr. Keshav & Dr. Manu"
          className="couple-photo-img"
        />
      </div>
      <p className="photo-caption">Dr. Keshav &amp; Dr. Manu</p>
    </div>
  );
}
