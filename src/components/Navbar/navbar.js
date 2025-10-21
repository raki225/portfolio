import React, { useState } from 'react';
import './navbar.css';

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <nav className="navbar">
            <div className="logo">My Portfolio</div>
            <div className="desktopMenu">
                <a href="#home" className="desktopMenuListItem">Home</a>
                <a href="#about" className="desktopMenuListItem">About</a>
                <a href="#portfolio" className="desktopMenuListItem">Portfolio</a>
                <a href="#clients" className="desktopMenuListItem">Clients</a>
            </div>
            <button className="desktopMenuBtn">
                Contact Me
            </button>
            
            <div className='mobMenu' onClick={()=>setShowMenu(!showMenu)}>☰</div>
            <div className="navMenu" style={{display: showMenu? 'flex':'none'}}>
                <a href="#home" className="listItem" onClick={()=>setShowMenu(false)}>Home</a>
                <a href="#about" className="listItem" onClick={()=>setShowMenu(false)}>About</a>
                <a href="#portfolio" className="listItem" onClick={()=>setShowMenu(false)}>Portfolio</a>
                <a href="#clients" className="listItem" onClick={()=>setShowMenu(false)}>Clients</a>
                <a href="#contact" className="listItem" onClick={()=>setShowMenu(false)}>Contact</a>
            </div>
        </nav>
    )
}

export default Navbar;