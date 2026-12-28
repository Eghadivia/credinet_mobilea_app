export type AppModalVariant = "error" | "success" | "warning" | "info";

export type AppModalState = {
  visible: boolean;
  title: string;
  message: string;
  variant: AppModalVariant;
};

export type ShowAppModalPayload = {
  message: string;
  title?: string;
  variant?: AppModalVariant;
};

export const INITIAL_MODAL_STATE: AppModalState = {
  visible: false,
  title: "",
  message: "",
  variant: "error",
};
