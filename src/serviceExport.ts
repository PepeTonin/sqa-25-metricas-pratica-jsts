import { Report } from "./serviceReports";

export function exportData(report: Report): Record<string, unknown> {
  return {
    processed: {
      email: report.email,
      cnpj: report.cnpj,
      createdAt: report.createdAt,
    },
  };
}