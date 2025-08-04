import { BiSearch } from "react-icons/bi";
import { FaMicrophone } from "react-icons/fa";
import { IoMdCamera } from "react-icons/io";
import { LiaSearchPlusSolid } from "react-icons/lia";
import {
  FaYoutube,
  FaGithub,
  FaFacebook,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";

import "../main.css";

export default function MainComponent() {
  const savedSerches = [
    { name: "Fiverr", icon: <BiSearch /> },
    { name: "YouTube", icon: <FaYoutube /> },
    { name: "GitHub", icon: <FaGithub /> },
    { name: "Facebook", icon: <FaFacebook /> },
    { name: "LinkedIn", icon: <FaLinkedin /> },
    { name: "Twitter", icon: <FaTwitter /> },
  ];

  return (
    <div className="mainContainer">
      <h1 className="heading">Google</h1>

      <div className="searchbar2">
        <BiSearch />
        <input className="search2" placeholder="https://example.com" />
        <FaMicrophone />
        <IoMdCamera />
        <div className="aiSearch">
          <LiaSearchPlusSolid />
          <p className="aiSearchP">AI Mode</p>
        </div>
      </div>

      <div className="savedSearches">
        {savedSerches.map((item, index) => (
          <div key={index} className="savedItem">
            <div className="iconBottom">{item.icon}</div>
            <p className="iconsP">{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
