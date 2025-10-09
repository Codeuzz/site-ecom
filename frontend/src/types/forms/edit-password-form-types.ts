export type EditPasswordFormType = {
  email: string;
  password: string;
  confirmPassword: string;
};

export type EditPasswordPayload = Omit<
  EditPasswordFormType,
  "confirmPassword" | "email"
>;
