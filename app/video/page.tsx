'use client';

import VideoPage from '../../src/components/VideoPage/VideoPage';
import '../../src/components/VideoPage/videoPage.scss';

export default function Page() {
  return (
    <div style={{ minHeight: '100vh', width: '100%' }}>
      <VideoPage isStandalone={true} />
    </div>
  );
}