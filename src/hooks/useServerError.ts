import { useCallback } from "react";

import { useTranslation } from "@/localization";
import { useAppDispatch } from "@/redux";
import { hideAppModal, showAppModal } from "@/redux/slices/modalSlice";
import { getApiErrorMessage } from "@/utils";

type ModalCloseHandler = () => void;

let pendingModalCloseHandler: ModalCloseHandler | null = null;

/**
 * Runs and clears any pending handler registered for the next modal OK close.
 */
export const consumeModalCloseHandler = (): void => {
  const handler = pendingModalCloseHandler;
  pendingModalCloseHandler = null;
  handler?.();
};

/**
 * Returns helpers to show and dismiss server-side feedback in the global modal.
 */
export const useServerError = () => {
  const dispatch = useAppDispatch();
  const { t } = useTranslation();

  const showServerError = useCallback(
    (error: unknown) => {
      pendingModalCloseHandler = null;

      const message = getApiErrorMessage(error, t("errorApiDefault"));

      dispatch(
        showAppModal({
          message,
          title: "",
          variant: "error",
        }),
      );
    },
    [dispatch, t],
  );

  /**
   * Shows a success message in the global modal (e.g. password changed).
   * Optional onClose runs after the user dismisses the modal with OK.
   */
  const showServerSuccess = useCallback(
    (message: string, onClose?: ModalCloseHandler) => {
      pendingModalCloseHandler = onClose ?? null;

      dispatch(
        showAppModal({
          message,
          title: "",
          variant: "success",
        }),
      );
    },
    [dispatch],
  );

  const hideServerError = useCallback(() => {
    pendingModalCloseHandler = null;
    dispatch(hideAppModal());
  }, [dispatch]);

  return { hideServerError, showServerError, showServerSuccess };
};
