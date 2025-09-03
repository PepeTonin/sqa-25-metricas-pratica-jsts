const MAX_CPF_LENGTH = 11;
const MASK01 = 3;
const MASK02 = 6;
const MASK03 = 9;

export class CPFUtils {
  public static validateCPF(cpf: string): boolean {
    const cleanedCpf = cpf.replace(/\D/g, "");

    if (cleanedCpf.length !== MAX_CPF_LENGTH) {
      return false;
    }

    if (/^(\d)\1{10}$/.test(cleanedCpf)) {
      return false;
    }

    const firstDigit = this.calculateFirstVerifierDigit(cleanedCpf);
    const secondDigit = this.calculateSecondVerifierDigit(cleanedCpf);

    return (
      parseInt(cleanedCpf.charAt(9)) === firstDigit &&
      parseInt(cleanedCpf.charAt(10)) === secondDigit
    );
  }

  private static calculateFirstVerifierDigit(cpf: string): number {
    let temp = 0;
    for (let i = 0; i < 9; i++) {
      temp += parseInt(cpf.charAt(i)) * (10 - i);
    }
    const remainder = temp % MAX_CPF_LENGTH;
    return remainder < 2 ? 0 : MAX_CPF_LENGTH - remainder;
  }

  private static calculateSecondVerifierDigit(cpf: string): number {
    let temp = 0;
    for (let i = 0; i < 10; i++) {
      temp += parseInt(cpf.charAt(i)) * (MAX_CPF_LENGTH - i);
    }
    const remainder = temp % MAX_CPF_LENGTH;
    return remainder < 2 ? 0 : MAX_CPF_LENGTH - remainder;
  }

  public static maskCPF(cpf: string): string {
    const cleanedCpf = cpf.replace(/\D/g, "");

    if (cleanedCpf.length !== MAX_CPF_LENGTH) {
      throw new Error("CPF deve ter 11 dígitos");
    }

    let maskedCpf = "";
    for (let i = 0; i < cleanedCpf.length; i++) {
      if (i === MASK01 || i === MASK02) {
        maskedCpf += ".";
      } else if (i === MASK03) {
        maskedCpf += "-";
      }
      maskedCpf += cleanedCpf.charAt(i);
    }

    return maskedCpf;
  }

  public static unmaskCPF(cpf: string): string {
    return cpf.replace(/\D/g, "");
  }

  public static generateValidCPF(): string {
    const generateRandomDigits = (length: number): string => {
      let randomDigits = "";
      for (let i = 0; i < length; i++) {
        randomDigits += Math.floor(Math.random() * 10).toString();
      }
      return randomDigits;
    };

    const calculateVerifierDigit = (
      partialCPF: string,
      isFirstDigit: boolean
    ): number => {
      const weights = isFirstDigit
        ? [10, 9, 8, 7, 6, 5, 4, 3, 2]
        : [MAX_CPF_LENGTH, 10, 9, 8, 7, 6, 5, 4, 3, 2];
      let temp = 0;

      for (let i = 0; i < weights.length; i++) {
        temp += parseInt(partialCPF.charAt(i)) * weights[i];
      }

      const remainder = temp % MAX_CPF_LENGTH;
      return remainder < 2 ? 0 : MAX_CPF_LENGTH - remainder;
    };

    let partialCPF = generateRandomDigits(9);

    const firstDigit = calculateVerifierDigit(partialCPF, true);
    partialCPF += firstDigit.toString();

    const secondDigit = calculateVerifierDigit(partialCPF, false);
    partialCPF += secondDigit.toString();

    return partialCPF;
  }

  public static isValidFormat(cpf: string): boolean {
    const formatRegex = /^\d{3}\.\d{3}\.\d{3}-\d{2}$/;
    const unmaskedRegex = /^\d{11}$/;
    const partialRegex = /^\d{0,3}(\.\d{0,3})?(\.\d{0,3})?(-\d{0,2})?$/;

    return (
      formatRegex.test(cpf) || unmaskedRegex.test(cpf) || partialRegex.test(cpf)
    );
  }
}