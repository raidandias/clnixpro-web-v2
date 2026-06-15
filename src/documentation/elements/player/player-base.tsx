import React from 'react';
import ReactPlayer from 'react-player/lazy';

const PlayerBaseDocs = () => {
  return (
    <div className="flex w-full">
      <ReactPlayer url="https://www.youtube.com/watch?v=QwSN4n2sjR8&ab_channel=DesignCourse" />
    </div>
  );
};

export default PlayerBaseDocs;
