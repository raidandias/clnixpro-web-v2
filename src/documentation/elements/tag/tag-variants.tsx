import React from 'react';
import Tag from '@/components/elements/base/tag/Tag';

const TagVariantsDocs = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <Tag variant="solid" shape="smooth" color="primary">
        Category
      </Tag>
      <Tag variant="pastel" shape="smooth" color="primary">
        Category
      </Tag>
      <Tag variant="outlined" shape="smooth" color="primary">
        Category
      </Tag>
    </div>
  );
};

export default TagVariantsDocs;
