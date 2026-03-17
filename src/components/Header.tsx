import React from 'react';
import { getSetting } from './utils/getSetting';

const Header: React.FC = () => {
    const logo = getSetting('header_logo', '');
    const siteName = getSetting('header_site_name', 'Calculation Tools Nest');
    const tagline = getSetting('header_tagline', 'Free Online Calculation Tools');
    const primaryBgColor = getSetting('primary_bg_color', '#1a1a1a');
    const headerTextColor = getSetting('header_text_color', '#ffffff');
    const showSearch = getSetting('show_search', true);

    return (
        <header style={{ backgroundColor: primaryBgColor, color: headerTextColor }} className="header">
            <div className="header-content">
                {logo && <img src={logo} alt={siteName} className="header-logo" style={{ borderRadius: '50%', maxWidth: '120px' }} />}
                <div className="header-text">
                    <h1>{siteName}</h1>
                    <p>{tagline}</p>
                </div>
                {showSearch && (
                    <div className="search-bar">
                        <input type="text" placeholder="Search..." />
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;