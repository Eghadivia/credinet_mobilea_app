/** Register request payload. */
export interface IRegister {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  termsAccepted: boolean;
}

export interface IRegisterError {
  message: string;
  error: string;
  statusCode: number;
}

/** Register API response shape. */
export type RegisterResponse = {
  message: string;
};
