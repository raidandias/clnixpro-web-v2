import React from 'react';
import Tag from '@/components/elements/base/tag/Tag';

const TagOutlinedColorsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag variant="outlined" shape="smooth" color="default">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="contrast">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="muted">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="primary">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="info">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="success">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="warning">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="danger">
        Category
      </Tag>
    </div>
  );
};

export default TagOutlinedColorsDocs;
