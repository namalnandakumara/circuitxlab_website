import React, { useState } from "react";

// Replace with your actual image paths or URLs
const images = [
  "/images/2.png",
  //"/images/c1.jpeg",
  "/images/3.png",
  "/images/4.png",
  "/images/1.png",
];

export default function ProductImageViewer() {
  const [selectedImage, setSelectedImage] = useState(images[0]);

  return (
    <div className="flex flex-col md:flex-row gap-6 w-[90vw] mx-auto bg-red-400">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-visible w-[20%] bg-amber-300 ">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Thumbnail ${idx + 1}`}
            onClick={() => setSelectedImage(img)}
            className={`w-16 h-20  md:w-28 md:h-24 object-cover border-2 rounded cursor-pointer transition duration-300 ${
              selectedImage === img ? "border-blue-600" : "border-gray-300"
            }`}
          />
        ))}
      </div>

      {/* Main Image */}
      <div className="relative overflow-hidden bg-green-400 group">
        <img
          src={selectedImage}
          alt="Selected Product"
          className="w-[300px]   h-[500px] object-contain rounded border transform transition-transform duration-300 group-hover:scale-110"
        />
      </div>
    </div>
  );
}
