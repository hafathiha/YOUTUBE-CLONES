import { Link } from "react-router-dom";
import {
  FaHome,
  FaClock,
  FaFire,
  FaGamepad,
  FaMusic
} from "react-icons/fa";

function Sidebar() {
  return (
    <div className="sidebar">

      <Link to="/">
        <FaHome /> Home
      </Link>

      <Link to="/watchlater">
        <FaClock /> Watch Later
      </Link>

      <a href="#">
        <FaFire /> Trending
      </a>

      <a href="#">
        <FaGamepad /> Gaming
      </a>

      <a href="#">
        <FaMusic /> Music
      </a>

    </div>
  );
}

export default Sidebar;

