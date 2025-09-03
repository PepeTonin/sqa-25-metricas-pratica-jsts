export interface Report {
  email: string;
  password: string;
  cnpj: string;
  createdAt: Date;
}

export function generateReport(data: { email: string; password: string; cnpj: string }): Report {
  return {
    ...data,
    createdAt: new Date(),
  };
}