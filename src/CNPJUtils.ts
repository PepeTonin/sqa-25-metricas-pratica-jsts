const MAX_CNPJ_LENGTH = 14;
const MagicNumber01= 11;
const MagicNumber02= 12;
const MagicNumber03= 13;

export class CNPJUtils {
  public static validateCNPJ(cnpj: string): boolean {
    const validarCNPJ = cnpj.replace(/\D/g, "");

    if (validarCNPJ.length !== MAX_CNPJ_LENGTH) {
      return false;
    }

    if (/^(\d)\1{13}$/.test(validarCNPJ)) {
      return false;
    }

    const part01Valid = this.validateCNPJPart01(cnpj);
    const part02Valid = this.validateCNPJPart02(cnpj);

    return part01Valid && part02Valid;
  }

  public static validateCNPJPart01(cnpj: string): boolean {
    const validarCNPJ = cnpj.replace(/\D/g, "");

    let temp = 0;
    const weights1: number[] = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    for (let i = 0; i < MagicNumber02; i++) {
      temp += parseInt(validarCNPJ.charAt(i)) * weights1[i];
    }
    const remainder = temp % MagicNumber01;
    const firstDigit = remainder < 2 ? 0 : MagicNumber01 - remainder;

    return (parseInt(validarCNPJ.charAt(MagicNumber02)) === firstDigit);
  }

  public static validateCNPJPart02(cnpj: string): boolean {
    const validarCNPJ = cnpj.replace(/\D/g, "");

    let temp = 0;
    const weights2: number[] = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    for (let i = 0; i < MagicNumber03; i++) {
      temp += parseInt(validarCNPJ.charAt(i)) * weights2[i];
    }

    const remainder = temp % MagicNumber01;
    const secondDigit = remainder < 2 ? 0 : MagicNumber01 - remainder;

    return (parseInt(validarCNPJ.charAt(MagicNumber03)) === secondDigit);
  }

  public static maskCNPJ(cnpj: string): string {
    const cleanMaskCNPJ = cnpj.replace(/\D/g, "");

    if (cleanMaskCNPJ.length !== MAX_CNPJ_LENGTH) {
      throw new Error("CNPJ deve ter 14 dígitos");
    }

    return CNPJUtils.cleanedMaskCNPJ(cleanMaskCNPJ);
  }

  public static cleanedMaskCNPJ (cnpj: string): string {
    let x1 = "";
    for (let i = 0; i < cnpj.length; i++) {
      if (i === 2 || i === 5) {
        x1 += ".";
      } else if (i === 8) {
        x1 += "/";
      } else if (i === MagicNumber02) {
        x1 += "-";
      }
      x1 += cnpj.charAt(i);
    }
    return x1;
  }

  public static unmaskCNPJ(cnpj: string): string {
    return cnpj.replace(/\D/g, "");
  }

  public static generateValidCNPJ(): string {
    const generateRandomDigits = (length: number): string => {
      let x = "";
      for (let i = 0; i < length; i++) {
        x += Math.floor(Math.random() * 10).toString();
      }
      return x;
    };

    const calculateVerifierDigit = (
      partialCNPJ: string,
      isFirstDigit: boolean
    ): number => {
      const weights: number[] = isFirstDigit
        ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
        : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
      let temp = 0;

      for (let i = 0; i < weights.length; i++) {
        temp += parseInt(partialCNPJ.charAt(i)) * weights[i];
      }

      const remainder = temp % MagicNumber01;
      return remainder < 2 ? 0 : MagicNumber01 - remainder;
    };

    let partialCNPJ = generateRandomDigits(MagicNumber02);

    const firstDigit = calculateVerifierDigit(partialCNPJ, true);
    partialCNPJ += firstDigit.toString();

    const secondDigit = calculateVerifierDigit(partialCNPJ, false);
    partialCNPJ += secondDigit.toString();

    return partialCNPJ;
  }

  public static isValidFormat(cnpj: string): boolean {
    const x = /^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/;
    if (x.test(cnpj)) {
      return true;
    }

    const x1 = /^\d{14}$/;
    if (x1.test(cnpj)) {
      return true;
    }

    const temp = /^\d{0,2}(\.\d{0,3})?(\.\d{0,3})?(\/\d{0,4})?(-\d{0,2})?$/;
    if (temp.test(cnpj)) {
      return true;
    }

    return false;
  }
}