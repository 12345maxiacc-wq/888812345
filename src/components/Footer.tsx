import React from 'react';
import { getSetting } from './utils/getSetting';

const Footer: React.FC = () => {
    const footerSiteName = getSetting('footer_site_name', 'Calculation Tools Nest');
    const hideSocialIcons = getSetting('hide_footer_social', true);
    const footerBgColor = getSetting('footer_bg_color', '#1a1a1a');
    const footerTextColor = getSetting('footer_text_color', '#ffffff');
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{ backgroundColor: footerBgColor, color: footerTextColor, padding: '20px 0' }}>
            <div className="container">
                <p>{footerSiteName} &copy; {currentYear}</p>
                {!hideSocialIcons && (
                    <div className="social-icons">
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://example.com" target="_blank" rel="noopener noreferrer">Website</a>
                    </div>
                )}
            </div>
        </footer>
    );
};

export default Footer;