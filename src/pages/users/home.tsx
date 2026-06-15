import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';

import Button from '@/components/elements/base/button/Button';
import Modal from '@/components/elements/base/modal/Modal';
import Layout from '@/layouts/Default';
import UserForm from '@/modules/users/components/form/user-form';
import UserList from '@/modules/users/components/list/user-list';
import { useUsers } from '@/modules/users/use-users.hook';

const UsersListPage = () => {
  const { users, loading, error, findAll } = useUsers();

  // Controle do modal (criacao / edicao).
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadUsers = async () => {
    try {
      await findAll();
    } catch {
      // erro tratado via estado `error` do hook
    }
  };

  const handleOpenCreate = () => {
    setSelectedId(undefined);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (id: string) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedId(undefined);
  };

  const handleSuccess = async () => {
    handleCloseModal();
    await loadUsers();
  };

  return (
    <Layout title="Usuarios" color="muted">
      <main id="users-list-wrapper" className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-col">
            <h2 className="font-sans text-2xl font-light leading-tight text-muted-800 dark:text-muted-100">
              Usuarios
            </h2>
            <p className="font-sans text-sm text-muted-400">
              Gerencie os usuarios cadastrados na sua clinica.
            </p>
          </div>
          <div className="flex w-full items-center justify-end md:w-auto">
            <Button
              type="button"
              color="primary"
              onClick={handleOpenCreate}
              className="flex items-center gap-2"
            >
              <Icon icon="lucide:plus" className="h-4 w-4" />
              <span>Novo Usuario</span>
            </Button>
          </div>
        </div>

        {/* Lista (gerencia loading / erro / vazio internamente) */}
        <UserList
          users={users}
          loading={loading}
          error={!!error}
          onRetry={loadUsers}
          onEdit={handleOpenEdit}
          onCreate={handleOpenCreate}
        />

        {/* Modal de criacao / edicao (o formulario e auto-contido) */}
        <Modal open={isModalOpen} size="xl" onBackdropClick={handleCloseModal}>
          {isModalOpen && (
            <UserForm
              key={selectedId ?? 'new'}
              id={selectedId}
              onSuccess={handleSuccess}
              onClose={handleCloseModal}
            />
          )}
        </Modal>
      </main>
    </Layout>
  );
};

export default UsersListPage;
