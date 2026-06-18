import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import VideoCard from "../components/VideoCard";

import videos from "../data/videos";

function Home() {

  const [search, setSearch] = useState("");

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {

    document.body.className =
      darkMode
        ? "dark-theme"
        : "light-theme";

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    );

  }, [darkMode]);

  const filteredVideos =
    videos.filter(video =>
      video.title
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <>

      <Navbar
        search={search}
        setSearch={setSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <div className="layout">

        <Sidebar />

        <div className="video-grid">

          {filteredVideos.map(video => (

            <VideoCard
              key={video.id}
              video={video}
            />

          ))}

        </div>

      </div>

    </>
  );
}

export default Home;