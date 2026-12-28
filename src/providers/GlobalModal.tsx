import React from "react";

import { AppModal } from "@/components/modals";
import { consumeModalCloseHandler } from "@/hooks/useServerError";
import { useTranslation } from "@/localization";
import { hideAppModal, useAppDispatch, useAppSelector } from "@/redux";

/**
 * Renders the global app modal driven by Redux modal state.
 */
const GlobalModal = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();
  const { visible, title, message, variant } = useAppSelector(
    (state) => state.modal,
  );

  /**
   * Hides the modal, then runs any pending success onClose (e.g. navigate).
   */
  const handleClose = () => {
    dispatch(hideAppModal());
    consumeModalCloseHandler();
  };

  return (
    <AppModal
      confirmLabel={t("errorModalOk")}
      message={message}
      onClose={handleClose}
      title={title}
      variant={variant}
      visible={visible}
    />
  );
};

export default GlobalModal;
