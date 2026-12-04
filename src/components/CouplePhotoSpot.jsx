import React, { useRef, useState } from 'react';
import { Camera, Heart } from 'lucide-react';

export default function CouplePhotoSpot() {
  const [previewUrl, setPreviewUrl] = useState('/couple-photo.jpg');
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setHasError(false);
  };

  return (
    <div className="photo-spot-wrapper">
      <div className="photo-arch-frame">
        {!hasError ? (
          <img
            src={previewUrl}
            alt="Dr. Keshav & Dr. Manu"
            className="couple-photo-img"
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="photo-placeholder-inner">
            <div className="placeholder-icon-ring">
              <Heart size={28} strokeWidth={1.6} />
            </div>
            <p className="placeholder-title">Couple Photo Placeholder</p>
            <p className="placeholder-hint">
              Add your photo at <code>public/couple-photo.jpg</code> or preview one below
            </p>
            <button
              type="button"
              className="btn-outline-gold"
              onClick={() => inputRef.current?.click()}
            >
              <Camera size={16} />
              Preview Photo
            </button>
          </div>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          hidden
        />
      </div>
      {!hasError && (
        <button
          type="button"
          className="change-photo-link"
          onClick={() => inputRef.current?.click()}
        >
          <Camera size={14} /> Change preview photo
        </button>
      )}
    </div>
  );
}
