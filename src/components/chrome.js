import { useState } from "react";
import { VscChromeMinimize, VscChromeMaximize } from "react-icons/vsc";
import { IoMdClose } from "react-icons/io";
import { GoPlus } from "react-icons/go";
import { IoMdArrowBack, IoMdArrowForward } from "react-icons/io";
import { TbReload } from "react-icons/tb";
import { IoIosStarOutline } from "react-icons/io";
import { SlOptionsVertical } from "react-icons/sl";
import { FaRegUserCircle } from "react-icons/fa";
import { TbDeviceTabletSearch } from "react-icons/tb";
import { BiSearch } from "react-icons/bi";
import { PiFlaskFill, PiDotsNineBold } from "react-icons/pi";
import { RxCross2 } from "react-icons/rx";
import { FaChrome } from "react-icons/fa";
import MainComponent from "../components/main";

import "../styles.css";

export default function Chrome() {
  const [current, setCurrent] = useState(1);

  return (
    <div id="container">
      <div className="top">
        <div className="window">
          <div
            className={`newWindow ${current === 1 ? "activeTab" : ""}`}
            onClick={() => setCurrent(1)}
          >
            <div className="newWindowIcon">
              <FaChrome />
              <p className="newWindowP">New Tab 1</p>
            </div>
            <RxCross2 />
          </div>
          <div
            className={`newWindow ${current === 2 ? "activeTab" : ""}`}
            onClick={() => setCurrent(2)}
          >
            <div className="newWindowIcon">
              <FaChrome />
              <p className="newWindowP">New Tab 2</p>
            </div>
            <RxCross2 />
          </div>
          <GoPlus />
        </div>
        <div className="windowIcon">
          <VscChromeMinimize />
          <VscChromeMaximize />
          <IoMdClose />
        </div>
      </div>

      <div className="addressBaar">
        <div className="icons">
          <IoMdArrowBack className="arrow" />
          <IoMdArrowForward className="arrow" />
          <TbReload />
        </div>
        <div className="searchbar">
          <BiSearch className="searchIcon" />
          <input className="search" placeholder="https://example.com" />
          <IoIosStarOutline />
        </div>
        <div className="icons">
          <TbDeviceTabletSearch />
          <FaRegUserCircle />
          <SlOptionsVertical />
        </div>
      </div>

      <div className="iconBar">
        <p>Gmail</p>
        <p>Images</p>
        <PiFlaskFill />
        <PiDotsNineBold />
      </div>

      <MainComponent />
    </div>
  );
}
