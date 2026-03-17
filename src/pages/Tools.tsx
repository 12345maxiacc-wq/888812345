import React from 'react';
import { getSetting } from '../components/utils/getSetting';
import ToolsGrid from '../components/ToolsGrid';

const Tools: React.FC = () => {
    const toolsCount = getSetting('tools_count', 8);
    const hideViewAll = getSetting('hide_tools_view_all', true);

    return (
        <div className="tools-page">
            <h1>{getSetting('tools_page_title', 'Available Tools')}</h1>
            <ToolsGrid toolsCount={toolsCount} hideViewAll={hideViewAll} />
        </div>
    );
};

export default Tools;