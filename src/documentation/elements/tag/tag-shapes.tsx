import React from 'react';
import Tag from '@/components/elements/base/tag/Tag';

const TagShapesDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag variant="solid" shape="straight">
        Category
      </Tag>
      <Tag variant="solid" shape="rounded">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth">
        Category
      </Tag>
      <Tag variant="solid" shape="curved">
        Category
      </Tag>
      <Tag variant="solid" shape="full">
        Category
      </Tag>
    </div>
  );
};

export default TagShapesDocs;
