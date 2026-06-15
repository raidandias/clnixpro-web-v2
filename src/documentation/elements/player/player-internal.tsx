import React from 'react';
import ReactPlayer from 'react-player/lazy';

const PlayerInternalDocs = () => {
  return (
    <div className="flex w-full">
      <ReactPlayer url="/img/video/bathroom.mp4" controls />
    </div>
  );
};

export default PlayerInternalDocs;
