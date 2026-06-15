import React from 'react';
import Tag from '@/components/elements/base/tag/Tag';

const TagShadowsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag variant="solid" shape="smooth" color="default" shadow="default">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="contrast" shadow="contrast">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="muted" shadow="muted">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="primary" shadow="primary">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="info" shadow="info">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="success" shadow="success">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="warning" shadow="warning">
        Category
      </Tag>
      <Tag variant="solid" shape="smooth" color="danger" shadow="danger">
        Category
      </Tag>
    </div>
  );
};

export default TagShadowsDocs;
