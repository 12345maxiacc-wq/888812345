import React from 'react';
import { getSetting } from './utils/getSetting';

const Sidebar: React.FC = () => {
    const sidebarEnabled = getSetting('sidebar_enabled', true);
    const sidebarItems = [
        { name: getSetting('sidebar_item_1_name', 'Item 1'), link: getSetting('sidebar_item_1_link', '#'), icon: getSetting('sidebar_item_1_icon', '🔗'), enabled: getSetting('sidebar_item_1_enable', true) },
        { name: getSetting('sidebar_item_2_name', 'Item 2'), link: getSetting('sidebar_item_2_link', '#'), icon: getSetting('sidebar_item_2_icon', '🔗'), enabled: getSetting('sidebar_item_2_enable', true) },
        { name: getSetting('sidebar_item_3_name', 'Item 3'), link: getSetting('sidebar_item_3_link', '#'), icon: getSetting('sidebar_item_3_icon', '🔗'), enabled: getSetting('sidebar_item_3_enable', true) },
        { name: getSetting('sidebar_item_4_name', 'Item 4'), link: getSetting('sidebar_item_4_link', '#'), icon: getSetting('sidebar_item_4_icon', '🔗'), enabled: getSetting('sidebar_item_4_enable', true) },
        { name: getSetting('sidebar_item_5_name', 'Item 5'), link: getSetting('sidebar_item_5_link', '#'), icon: getSetting('sidebar_item_5_icon', '🔗'), enabled: getSetting('sidebar_item_5_enable', false) },
    ].filter(item => item.enabled);

    if (!sidebarEnabled || sidebarItems.length === 0) {
        return null;
    }

    return (
        <aside className="omni-sidebar" style={{ width: 'var(--omni-sidebar-width)' }}>
            <h2>Quick Links</h2>
            <ul>
                {sidebarItems.map((item, index) => (
                    <li key={index}>
                        <a href={item.link}>
                            <span>{item.icon}</span> {item.name}
                        </a>
                    </li>
                ))}
            </ul>
            {getSetting('sidebar_code', '') && (
                <div className="custom-html">
                    {getSetting('sidebar_code')}
                </div>
            )}
        </aside>
    );
};

export default Sidebar;