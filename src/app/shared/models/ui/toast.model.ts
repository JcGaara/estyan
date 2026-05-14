
export type ToastUiType = 'success' | 'error' | 'info' | 'warning';

export interface ToastUi {
  message: string;
  type: ToastUiType;
  duration: number;
}