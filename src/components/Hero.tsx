import React from 'react';
import { getSetting } from './utils/getSetting';

const Hero: React.FC = () => {
    const heroBgColor = getSetting('hero_bg_color', '#1a1a1a');
    const heroTextColor = getSetting('hero_text_color', '#ffffff');
    const heroPreLine = getSetting('hero_pre_line', '');
    const heroH1 = getSetting('hero_h1', 'Find Your Perfect Calculator');
    const heroH2 = getSetting('hero_h2', 'Free online calculation tools for everyone');
    const heroH3 = getSetting('hero_h3', 'Fast, accurate, and easy to use');
    const heroButtonBg = getSetting('hero_button_bg', '#ffffff');
    const heroButtonText = getSetting('hero_button_text', '#1a1a1a');

    const buttons = [
        {
            enabled: getSetting('hero_btn1_enable', true),
            text: getSetting('hero_btn1_text', 'Explore Tools'),
            emoji: getSetting('hero_btn1_emoji', '🛠️'),
            link: getSetting('hero_btn1_link', '/tools'),
        },
        {
            enabled: getSetting('hero_btn2_enable', false),
            text: getSetting('hero_btn2_text', 'Button 2'),
            emoji: getSetting('hero_btn2_emoji', '🔧'),
            link: getSetting('hero_btn2_link', '/tools'),
        },
        {
            enabled: getSetting('hero_btn3_enable', false),
            text: getSetting('hero_btn3_text', 'Button 3'),
            emoji: getSetting('hero_btn3_emoji', '⚙️'),
            link: getSetting('hero_btn3_link', '/tools'),
        },
        {
            enabled: getSetting('hero_btn4_enable', false),
            text: getSetting('hero_btn4_text', 'Button 4'),
            emoji: getSetting('hero_btn4_emoji', '📐'),
            link: getSetting('hero_btn4_link', '/tools'),
        },
        {
            enabled: getSetting('hero_btn5_enable', false),
            text: getSetting('hero_btn5_text', 'Button 5'),
            emoji: getSetting('hero_btn5_emoji', '📊'),
            link: getSetting('hero_btn5_link', '/tools'),
        },
    ];

    return (
        <section style={{ backgroundColor: heroBgColor, color: heroTextColor }} className="hero">
            {heroPreLine && <div className="hero-pre-line">{heroPreLine}</div>}
            <h1>{heroH1}</h1>
            <h2>{heroH2}</h2>
            <h3>{heroH3}</h3>
            <div className="hero-buttons">
                {buttons.map((button, index) => 
                    button.enabled && (
                        <a 
                            key={index} 
                            href={button.link} 
                            style={{ backgroundColor: heroButtonBg, color: heroButtonText }} 
                            className="hero-button"
                        >
                            {button.emoji} {button.text}
                        </a>
                    )
                )}
            </div>
        </section>
    );
};

export default Hero;