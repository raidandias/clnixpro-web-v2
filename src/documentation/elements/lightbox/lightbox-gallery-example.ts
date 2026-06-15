const example = `
import React, { useState } from "react";
import Image from "next/image";
import FsLightbox from "fslightbox-react";

const images = [
  "/img/ui/8.png",
  "/img/ui/12.png",
  "/img/ui/10.png",
  "/img/ui/9.png",
  "/img/ui/13.png",
  "/img/ui/14.png",
];

const LightboxGalleryDocs = () => {
  const [lightboxOne, setLightboxOne] = useState(false);
  return (
    <div className="relative">
      <div className="flex grid w-full grid-cols-1 gap-6 md:grid-cols-3">
        {images.map((image, i) => (
          <div key={i}>
            <Image
              src={image}
              alt="Lightbox demo"
              className="cursor-pointer rounded-xl"
              width={800}
              height={600}
              onClick={() => setLightboxOne(!lightboxOne)}
            />
          </div>
        ))}
      </div>
      <FsLightbox toggler={lightboxOne} sources={images} />
    </div>
  );
};

export default LightboxGalleryDocs;
`;

export default example;
