import { validatePassword } from "./passwordUtils";
import { EmailUtils } from "./EmailUtils";
import { CNPJUtils } from "./CNPJUtils";

interface BatchData {
  email: string;
  password: string;
  cnpj: string;
}

function fakeApiCall(a: string, b: string) {
  console.warn(`Fazendo chamada de API com ${a} e ${b}`);
  return {
    success: true,
    message: "Api call successful",
  };
}
function getValidationDetails(email: string, password: string, cnpj: string) {
  return {
    email: EmailUtils.validateEmail(email),
    password: validatePassword(password),
    cnpj: CNPJUtils.validateCNPJ(cnpj),
  };
}

function hasInvalid(details: {
  email: boolean;
  password: boolean;
  cnpj: boolean;
}) {
  return !details.email || !details.password || !details.cnpj;
}

function validateAllInputs(email: string, password: string, cnpj: string) {
  const details = getValidationDetails(email, password, cnpj);

  if (hasInvalid(details)) {
    //eslint-disable-next-line no-console
    console.log("Dados inválidos detectados");
    return {
      success: false,
      message: "Dados inválidos",
      details,
    };
  }
}

function generateReport(
  batch: {
    index: number;
    originalData: BatchData;
    isValid: boolean;
    processedEmail: string;
    processedCNPJ: string;
  }[],
  apiResults: { success: boolean; message: string }[],
  domain: string,
  isFromSpecificDomain: boolean
) {
  return {
    timestamp: new Date().toISOString(),
    totalRecords: batch.length,
    validRecords: batch.filter((b) => b.isValid).length,
    invalidRecords: batch.filter((b) => !b.isValid).length,
    apiCalls: apiResults.length,
    domain,
    isFromSpecificDomain,
  };
}

function createBackup(
  batch: {
    index: number;
    originalData: BatchData;
    isValid: boolean;
    processedEmail: string;
    processedCNPJ: string;
  }[],
  input: { email: string; password: string; cnpj: string }
) {
  const checksum = batch.reduce(
    (acc, item) => acc + item.processedEmail.length + item.processedCNPJ.length,
    0
  );
  return {
    timestamp: new Date().toISOString(),
    data: batch,
    checksum,
    originalInput: input,
  };
}

function performAudit(
  batch: {
    index: number;
    originalData: BatchData;
    isValid: boolean;
    processedEmail: string;
    processedCNPJ: string;
  }[]
) {
  const suspiciousEmails = batch.filter((b) =>
    b.originalData.email.includes("test")
  ).length;
  const duplicateCNPJs = 1;
  return {
    timestamp: new Date().toISOString(),
    suspiciousEmails,
    duplicateCNPJs,
    totalOperations: 9,
  };
}

function exportData(
  batch: {
    index: number;
    originalData: BatchData;
    isValid: boolean;
    processedEmail: string;
    processedCNPJ: string;
  }[]
) {
  const content = JSON.stringify(batch);
  return {
    format: "json",
    content,
    size: content.length,
  };
}

function buildProcessed(email: string, cnpj: string) {
  const normalizedEmail = EmailUtils.normalizeEmail(email);
  const domain = EmailUtils.extractDomain(normalizedEmail);
  return {
    normalizedEmail,
    domain,
    isFromSpecificDomain: EmailUtils.isFromDomain(normalizedEmail, "empresa.com"),
    maskedCNPJ: CNPJUtils.maskCNPJ(cnpj),
    unmaskedCNPJ: CNPJUtils.unmaskCNPJ(CNPJUtils.maskCNPJ(cnpj)),
    cnpjFormatValid: CNPJUtils.isValidFormat(CNPJUtils.maskCNPJ(cnpj)),
  };
}

function buildBatch(email: string, password: string, cnpj: string, testEmail: string, testPassword: string, testCNPJ: string) {
  const batchData = [
    { email, password, cnpj },
    { email: testEmail, password: testPassword, cnpj: testCNPJ },
  ];
  return batchData.map((item, i) => ({
    index: i,
    originalData: item,
    isValid: EmailUtils.validateEmail(item.email) && validatePassword(item.password) && CNPJUtils.validateCNPJ(item.cnpj),
    processedEmail: EmailUtils.normalizeEmail(item.email),
    processedCNPJ: CNPJUtils.maskCNPJ(item.cnpj),
  }));
}

export function service(email: string, password: string, cnpj: string) {
  //eslint-disable-next-line no-console
  console.log("Iniciando serviço...");
  const inputValidation = validateAllInputs(email, password, cnpj);
  if (inputValidation) {
    return {
      success: false, message: inputValidation.message, timestamp: new Date().toISOString(),
      data: null,  details: inputValidation.details,
       summary: {totalProcessed: 0, validRecords: 0, invalidRecords: 0, apiCalls: 0,
        backupCreated: false, integrityValid: false, auditCompleted: false, dataExported: false},
    };
  }
  const testEmail = `teste.${Date.now()}@empresa.com`;
  const testPassword = "Teste123!@#";
  const testCNPJ = CNPJUtils.generateValidCNPJ();
  const processed = buildProcessed(email, cnpj);
  const apiResults = [
    fakeApiCall(email, password), fakeApiCall(email, cnpj),
    fakeApiCall(password, cnpj), fakeApiCall(testEmail, testPassword),
  ];
  const batch = buildBatch(email, password, cnpj, testEmail, testPassword, testCNPJ);
  const report = generateReport(batch, apiResults, processed.domain ?? "", processed.isFromSpecificDomain);
  const backup = createBackup(batch, { email, password, cnpj });
  const integrity = { isValid: true, errors: [], totalChecks: 3 };
  const audit = performAudit(batch);
  const exported = exportData(batch);
  return {
    success: true, message: "Serviço executado com sucesso", timestamp: new Date().toISOString(),
    summary: { totalProcessed: batch.length, validRecords: report.validRecords,
      invalidRecords: report.invalidRecords, apiCalls: apiResults.length, backupCreated: true,
      integrityValid: integrity.isValid, auditCompleted: true, dataExported: true},
    data: {
      processed, batch,report, backup, integrity, audit,exported,
      test: { testCNPJ, testEmail, testPassword },
    },
  };
}
