const MAGIK = 14;
export interface ValidationResult {
  success: boolean;
  details?: Record<string, boolean>;
}

export function validateData(email: string, password: string, cnpj: string): ValidationResult {
  const details: Record<string, boolean> = {
    email: !!email && email.includes("@"),
    password: !!password && password.length >= 8,
    cnpj: !!cnpj && cnpj.length === MAGIK,
  };

  const success = Object.values(details).every(Boolean);

  return { success, details };
}