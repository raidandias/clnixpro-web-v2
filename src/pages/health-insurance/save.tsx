import { useEffect } from 'react';
import { useRouter } from 'next/router';

import Layout from '@/layouts/Default';
import { FormSkeleton } from '@/components/elements/base/skeleton';

/**
 * O fluxo de criacao/edicao de convenios agora acontece via Modal na
 * listagem (/health-insurance). Esta rota e mantida apenas por
 * compatibilidade e redireciona para a listagem.
 */
const HealthInsuranceSaveRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;
    router.replace('/health-insurance');
  }, [router]);

  return (
    <Layout title="Convênios" color="muted">
      <main className="mx-auto max-w-3xl">
        <FormSkeleton fields={5} />
      </main>
    </Layout>
  );
};

export default HealthInsuranceSaveRedirect;
