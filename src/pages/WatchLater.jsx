import { useEffect, useState } from "react";
import VideoCard from "../components/VideoCard";

function WatchLater() {

  const [videos, setVideos] = useState([]);

  useEffect(() => {

    const saved =
      JSON.parse(
        localStorage.getItem("watchLater")
      ) || [];

    setVideos(saved);

  }, []);

  return (

    <div className="watchlater-page">

      <h1>⏰ Watch Later</h1>

      <div className="video-grid">

        {videos.map(video => (

          <VideoCard
            key={video.id}
            video={video}
          />

        ))}

      </div>

    </div>

  );
}

export default WatchLater;