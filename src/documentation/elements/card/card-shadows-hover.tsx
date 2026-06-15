import React from 'react';
import Card from '@/components/elements/base/card/Card';

const CardShadowsHoverDocs = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ltablet:grid-cols-3">
      <Card shape="smooth" color="default" shadow="hover" className="p-6">
        <h5 className="font-sans text-base font-light text-muted-800 dark:text-muted-100">
          Iam a card
        </h5>
        <p className="font-sans text-sm text-muted-400">Iam a card subtitle</p>
      </Card>
      <Card shape="smooth" color="default" shadow="hover" className="p-6">
        <h5 className="font-sans text-base font-light text-muted-800 dark:text-muted-100">
          Iam a card
        </h5>
        <p className="font-sans text-sm text-muted-400">Iam a card subtitle</p>
      </Card>
      <Card shape="smooth" color="default" shadow="hover" className="p-6">
        <h5 className="font-sans text-base font-light text-muted-800 dark:text-muted-100">
          Iam a card
        </h5>
        <p className="font-sans text-sm text-muted-400">Iam a card subtitle</p>
      </Card>
    </div>
  );
};

export default CardShadowsHoverDocs;
