// GridContent.tsx
import React from 'react';
import contentTypes from './contentTypes';

interface GridContentProps {
  content: {
    type: string;
    data: any;
  };
}

const GridContent: React.FC<GridContentProps> = ({ content }) => {
  const ContentTypeComponent = contentTypes[content.type];

  if (!ContentTypeComponent) {
    return <div>Unknown content type</div>;
  }

  return <ContentTypeComponent data={content.data} />;
};

export default GridContent;