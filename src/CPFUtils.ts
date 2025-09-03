export class CPFUtils {
  private static readonly cpfAllowedLength = 11;

  private static onlyDigits(cpf: string): string {
    return cpf.replace(/\D/g, "");
  }

  private static hasValidLength(cpf: string): boolean {
    return cpf.length === this.cpfAllowedLength;
  }

  private static isBlockedSequence(cpf: string): boolean {
    return /^(\d)\1{10}$/.test(cpf);
  }

  private static calculateVerifierDigit(cpf: string, factor: number): number {
    let sum = 0;
    for (let i = 0; i < factor - 1; i++) {
      sum += parseInt(cpf.charAt(i)) * (factor - i);
    }
    const remainder = sum % this.cpfAllowedLength;
    return remainder < 2 ? 0 : this.cpfAllowedLength - remainder;
  }

  public static validateCPF(cpf: string | null | undefined): boolean {
    if (!cpf || cpf === "") {
      throw new Error("CPF não pode ser nulo ou indefinido");
    }

    const digits = this.onlyDigits(cpf);
    if (!this.hasValidLength(digits) || this.isBlockedSequence(digits)) {
      return false;
    }

    const firstDigit = this.calculateVerifierDigit(digits, 10);
    const secondDigit = this.calculateVerifierDigit(digits, 11);

    return (
      parseInt(digits.charAt(9)) === firstDigit &&
      parseInt(digits.charAt(10)) === secondDigit
    );
  }

  public static maskCPF(cpf: string | null | undefined): string | false {
    if (!cpf || cpf === "") {
      throw new Error("CPF não pode ser nulo ou indefinido");
    }
    const digits = this.onlyDigits(cpf);
    if (!this.hasValidLength(digits)) {
      throw new Error("CPF deve ter 11 dígitos");
    }

    return digits.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
  }

  public static unmaskCPF(cpf: string | null | undefined): string | false {
    if (!cpf || cpf === "") {
      throw new Error("CPF não pode ser nulo ou indefinido");
    }
    return cpf.replace(/\D/g, "");
  }

  public static generateValidCPF(): string {
    const generateRandomDigits = (length: number): string => {
      let x = "";
      for (let i = 0; i < length; i++) {
        x += Math.floor(Math.random() * 10).toString();
      }
      return x;
    };

    const calculateVerifierDigit = (
      partialCPF: string,
      isFirstDigit: boolean
    ): number => {
      const weights: number[] = isFirstDigit
        ? [10, 9, 8, 7, 6, 5, 4, 3, 2]
        : [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
      let temp = 0;
      const cpfAllowedLength = 11;

      for (let i = 0; i < weights.length; i++) {
        temp += parseInt(partialCPF.charAt(i)) * weights[i];
      }

      const remainder = temp % cpfAllowedLength;
      return remainder < 2 ? 0 : cpfAllowedLength - remainder;
    };

    let partialCPF = generateRandomDigits(9);

    const firstDigit = calculateVerifierDigit(partialCPF, true);
    partialCPF += firstDigit.toString();

    const secondDigit = calculateVerifierDigit(partialCPF, false);
    partialCPF += secondDigit.toString();

    return partialCPF;
  }

  public static isValidFormat(cpf: string): boolean {
    const x = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    if (x.test(cpf)) {
      return true;
    }

    const x1 = /^\d{11}$/;
    if (x1.test(cpf)) {
      return true;
    }

    const temp = /^\d{0,3}(\.\d{0,3})?(\.\d{0,3})?(-\d{0,2})?$/;
    if (temp.test(cpf)) {
      return true;
    }

    return false;
  }
}
