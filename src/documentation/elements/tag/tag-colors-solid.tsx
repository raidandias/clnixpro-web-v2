import React from 'react';
import Tag from '@/components/elements/base/tag/Tag';

const TagSolidColorsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag variant="solid" shape="smooth" color="default">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="contrast">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="muted">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="primary">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="info">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="success">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="warning">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="danger">
        Category
      </Tag>
    </div>
  );
};

export default TagSolidColorsDocs;
