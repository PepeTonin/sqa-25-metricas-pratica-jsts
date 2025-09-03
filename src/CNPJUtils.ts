export class CNPJUtils {
  private static readonly WEIGHTS_FIRST: number[] = [
    5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
  ];
  private static readonly WEIGHTS_SECOND: number[] = [
    6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
  ];

  public static validateCNPJ(cnpj: string): boolean {
    const x = this.unmaskCNPJ(cnpj);
    const cnpjLength = 14;

    if (x.length !== cnpjLength) {
      return false;
    }
    if (/^(\d)\1{13}$/.test(x)) {
      return false;
    }

    const firstDigit = this.calculateVerifierDigit(x, true);
    const secondDigit = this.calculateVerifierDigit(x, false);

    return (
      parseInt(x.charAt(12)) === firstDigit &&
      parseInt(x.charAt(13)) === secondDigit
    );
  }

  private static calculateVerifierDigit(
    cnpj: string,
    isFirstDigit: boolean
  ): number {
    const weights = isFirstDigit ? this.WEIGHTS_FIRST : this.WEIGHTS_SECOND;
    const length = isFirstDigit ? 12 : 13;

    let sum = 0;
    for (let i = 0; i < length; i++) {
      sum += parseInt(cnpj.charAt(i)) * weights[i];
    }

    const remainder = sum % 11;
    return remainder < 2 ? 0 : 11 - remainder;
  }

  public static maskCNPJ(cnpj: string): string {
    const x = this.unmaskCNPJ(cnpj);
    const cnpjLength = 14;

    if (x.length !== cnpjLength) {
      throw new Error("CNPJ deve ter 14 dígitos");
    }

    return `${x.substring(0, 2)}.${x.substring(2, 5)}.${x.substring(
      5,
      8
    )}/${x.substring(8, 12)}-${x.substring(12, cnpjLength)}`;
  }

  public static unmaskCNPJ(cnpj: string): string {
    return cnpj.replace(/\D/g, "");
  }

  public static generateValidCNPJ(): string {
    const generateRandomDigits = (length: number): string =>
      Array.from({ length }, () => Math.floor(Math.random() * 10)).join("");

    let partialCNPJ = generateRandomDigits(12);

    const firstDigit = this.calculateVerifierDigit(partialCNPJ, true);
    partialCNPJ += firstDigit.toString();

    const secondDigit = this.calculateVerifierDigit(partialCNPJ, false);
    partialCNPJ += secondDigit.toString();

    return partialCNPJ;
  }

  public static isValidFormat(cnpj: string): boolean {
    const formats = [
      /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/,
      /^\d{14}$/,
      /^\d{0,2}(\.\d{0,3})?(\.\d{0,3})?(\/\d{0,4})?(-\d{0,2})?$/,
    ];

    return formats.some((regex) => regex.test(cnpj));
  }
}
