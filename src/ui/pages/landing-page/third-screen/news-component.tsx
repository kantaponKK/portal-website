import { publicationDocuments } from '@/lib/constants/news';
import React, { useEffect } from 'react';

const NewsComponent: React.FC = () => {
  const documentUrl = publicationDocuments.publicationDocuments.url;
  
  return (
    <div
      style={{
        display: 'flex', // Use flexbox
        justifyContent: 'center', // Center horizontally
        alignItems: 'center', // Center vertically
        width: '100%',
        height: '100vh', // Full viewport height
        // overflow: 'hidden', // Prevent scrolling
      }}
    >
      <iframe
        src={documentUrl}
        style={{
          width: '85%',
          height: '90%',
          border: 'none',
          overflow: 'hidden', // Prevent internal scrollbars
        }}
        // scrolling="no" // Prevent iframe scrollbars
        tabIndex={-1}
        sandbox="allow-scripts allow-same-origin"
        title="News"
      />
    </div>
  );
};

export default NewsComponent;
