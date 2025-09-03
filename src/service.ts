import { validateData } from "./serviceValidation";
import { generateReport } from "./serviceReports";
import { exportData } from "./serviceExport";

export interface ServiceResult {
  success: boolean;
  message: string;
  timestamp: Date;
  summary?: Record<string, unknown>;
  details?: Record<string, unknown>;
  data?: Record<string, unknown>;
}

export function service(email: string, password: string, cnpj: string): ServiceResult {
  const isValid = validateData(email, password, cnpj);

  if (!isValid.success) {
    return {
      success: false,
      message: "Dados inválidos",
      timestamp: new Date(),
      details: isValid.details,
    };
  }

  const report = generateReport({ email, password, cnpj });
  const exported = exportData(report);

  return {
    success: true,
    message: "Serviço executado com sucesso",
    timestamp: new Date(),
    summary: { email },
    data: exported,
  };
}