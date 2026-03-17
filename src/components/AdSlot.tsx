import React from 'react';

interface AdSlotProps {
    adCode: string;
}

const AdSlot: React.FC<AdSlotProps> = ({ adCode }) => {
    if (!adCode) {
        return null; // Do not render if no ad code is provided
    }

    return (
        <div className="omni-ad" style={{ maxWidth: '100%', overflow: 'hidden', position: 'relative' }}>
            <div dangerouslySetInnerHTML={{ __html: adCode }} />
        </div>
    );
};

export default AdSlot;