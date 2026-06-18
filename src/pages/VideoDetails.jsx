import { useParams } from "react-router-dom";
import { useState } from "react";

import videos from "../data/videos";

function VideoDetails() {

  const { id } = useParams();

  const video =
    videos.find(
      item => item.id === Number(id)
    );

  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);
  const [subscribed, setSubscribed] = useState(false);

  if (!video) {
    return <h2>Video Not Found</h2>;
  }

  return (
    <div className="details">

      <iframe
        width="100%"
        height="500"
        src={video.videoUrl}
        title={video.title}
        allowFullScreen
      ></iframe>

      <h1>{video.title}</h1>

      <p>{video.views}</p>

      <div className="actions">

        <button
          onClick={() =>
            setLikes(likes + 1)
          }
        >
          👍 {likes}
        </button>

        <button
          onClick={() =>
            setDislikes(dislikes + 1)
          }
        >
          👎 {dislikes}
        </button>

        <button
          onClick={() =>
            navigator.clipboard.writeText(
              window.location.href
            )
          }
        >
          🔗 Share
        </button>

        <button
          onClick={() =>
            setSubscribed(!subscribed)
          }
        >
          {subscribed
            ? "Subscribed"
            : "Subscribe"}
        </button>

      </div>

      <div className="comments">

        <h2>💬 Comments</h2>

        <textarea
          placeholder="Write a comment..."
        ></textarea>

      </div>

    </div>
  );
}

export default VideoDetails;