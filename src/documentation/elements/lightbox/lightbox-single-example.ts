const example = `
import React, { useState } from "react";
import Image from "next/image";
import FsLightbox from "fslightbox-react";

const LightboxSingleDocs = () => {
  const [lightboxOne, setLightboxOne] = useState(false);
  const [lightboxTwo, setLightboxTwo] = useState(false);
  const [lightboxThree, setLightboxThree] = useState(false);
  return (
    <div className="relative">
      <div className="flex grid w-full grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <Image
            src="/img/ui/8.png"
            alt="Lightbox demo"
            className="rounded-xl cursor-pointer"
            width={800}
            height={600}
            onClick={() => setLightboxOne(!lightboxOne)}
          />
        </div>
        <div>
          <Image
            src="/img/ui/12.png"
            alt="Lightbox demo"
            className="rounded-xl cursor-pointer"
            width={800}
            height={600}
            onClick={() => setLightboxTwo(!lightboxTwo)}
          />
        </div>
        <div>
          <Image
            src="/img/ui/10.png"
            alt="Lightbox demo"
            className="rounded-xl cursor-pointer"
            width={800}
            height={600}
            onClick={() => setLightboxThree(!lightboxThree)}
          />
        </div>
      </div>
      <FsLightbox toggler={lightboxOne} sources={["/img/ui/8.png"]} />
      <FsLightbox toggler={lightboxTwo} sources={["/img/ui/12.png"]} />
      <FsLightbox toggler={lightboxThree} sources={["/img/ui/10.png"]} />
    </div>
  );
};

export default LightboxSingleDocs;
`;

export default example;
