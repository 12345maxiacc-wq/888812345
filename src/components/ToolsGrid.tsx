import React from 'react';
import { Tool } from '../types';
import { getSetting } from './utils/getSetting';

interface ToolsGridProps {
    tools: Tool[];
}

const ToolsGrid: React.FC<ToolsGridProps> = ({ tools }) => {
    const toolsCount = getSetting('tools_count', 8);
    const visibleTools = tools.slice(0, toolsCount).filter(tool => tool.enable);

    return (
        <section className="tools-grid">
            <h2>Popular Tools</h2>
            <div className="tools-grid__container">
                {visibleTools.map((tool, index) => (
                    <div key={index} className="tool-card">
                        <span className="tool-icon">{tool.emoji}</span>
                        <h3 className="tool-name">{tool.name}</h3>
                        <p className="tool-desc">{tool.desc}</p>
                        <a href={tool.link} className="tool-button">Use Tool</a>
                    </div>
                ))}
            </div>
            {getSetting('hide_tools_view_all', true) ? null : (
                <a href="/tools" className="view-all-tools">View All</a>
            )}
        </section>
    );
};

export default ToolsGrid;