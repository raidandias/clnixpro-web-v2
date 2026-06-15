import type { GetServerSideProps } from 'next';

// A criação/edição de agendamento agora acontece via modal na listagem
// (/health-schedule/home) usando o ScheduleForm integrado ao SDK de schedule.
// Esta rota antiga (que era uma cópia do formulário de profissional) foi
// substituída por um redirect para o fluxo correto.
export const getServerSideProps: GetServerSideProps = async () => ({
  redirect: { destination: '/health-schedule/home', permanent: false },
});

export default function HealthScheduleSaveRedirect() {
  return null;
}
