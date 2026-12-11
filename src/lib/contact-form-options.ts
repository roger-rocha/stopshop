// Sem zod: este módulo é importado pelo formulário no cliente.
export const contactDepartments = {
  marketing: "Marketing",
  atendimento: "Atendimento",
} as const;

export type ContactDepartment = keyof typeof contactDepartments;

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string };
