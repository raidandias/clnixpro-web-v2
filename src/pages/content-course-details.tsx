import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
const CoursePlayer = dynamic(() => import('@/components/video/CoursePlayer'), {
  ssr: false,
});
import Layout from '@/layouts/Default';

import { course } from '@/data/course';

const CourseDetails = () => {
  //React player reference
  const videoPlayerRef = useRef(null);
  const controlRef = useRef(null);
  return (
    <Layout title="Course Details" color="muted">
      <main id="course-details">
        <CoursePlayer
          course={course}
          playerRef={videoPlayerRef}
          playerControlsRef={controlRef}
        />
      </main>
    </Layout>
  );
};

export default CourseDetails;
