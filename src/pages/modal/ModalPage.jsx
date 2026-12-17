import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/shared/ui/button/Button.jsx';
import { Modal } from '@/shared/ui/modal/Modal.jsx';

export function ModalPage() {
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);

  const openModal = useCallback(() => {
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <section className="page">
      <h1>{t('modal.title')}</h1>

      <Button onClick={openModal}>{t('modal.open')}</Button>

      <Modal open={open} title={t('modal.title')} onClose={closeModal}>
        <p>{t('modal.content')}</p>

        <Button onClick={closeModal}>{t('modal.close')}</Button>
      </Modal>
    </section>
  );
}