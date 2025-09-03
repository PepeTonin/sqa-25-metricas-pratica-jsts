const MAX_EMAIL_LENGTH = 64;
const MAX_DOMAIN_LENGTH = 254;

export class EmailUtils {
  public static validateEmail(email: string): boolean {
    const padraoRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!padraoRegex.test(email)) {
      return false;
    }

    const parts = email.split("@");
    const emailParts = parts[0];
    const dominioParts = parts[1];

    if (!this.validarEmailParts(emailParts)) {
        return false;
    }
    if (!this.validarDominioParts(dominioParts)) {
        return false;
    }
    return true;
  }

  public static validarEmailParts(emailParts: string): boolean {
    if (emailParts.length > MAX_EMAIL_LENGTH) {
      return false;
    }
    if (emailParts.startsWith(".") || emailParts.endsWith(".")) {
      return false;
    }
    if (emailParts.includes("..")) {
      return false;
    }
    return true;
  }

  public static validarDominioParts(dominioParts: string): boolean  {
    if (dominioParts.length > MAX_DOMAIN_LENGTH) {
      return false;
    }
    if (!dominioParts.includes(".")) {
      return false;
    }
    if (dominioParts.startsWith(".") || dominioParts.endsWith(".")) {
      return false;
    }
    if (dominioParts.includes("..")) {
      return false;
    }
    return true;
  }

  public static extractDomain(email: string): string | null {
    if (!this.validateEmail(email)) {
      return null;
    }

    const parts = email.split("@");
    return parts[1] || null;
  }

  public static extractLocalPart(email: string): string | null {
    if (!this.validateEmail(email)) {
      return null;
    }

    const parts = email.split("@");
    return parts[0] || null;
  }

  public static isSameDomain(extraido: string, dominio: string): boolean {
    return (extraido.toLowerCase() === dominio.toLowerCase());
  }

  public static isSubdomain(extraido: string, dominio: string): boolean {
    return (extraido.toLowerCase().endsWith("." + dominio.toLowerCase()));
  }

  public static isMatchDomain(extraido: string, dominio: string): boolean {
    const Part1 = extraido.toLowerCase().split(".");
    const Part2 = dominio.toLowerCase().split(".");

    if (Part1.length >= Part2.length) {
      const temp = Part1.slice(-Part2.length);
      if (temp.join(".") === Part2.join(".")) {
        return true;
      }
    }
    return false;
  }

  public static isFromDomain(email: string, dominio: string): boolean {
    if (!this.validateEmail(email) || !dominio) {
      return false;
    }
    const extrairDomino = this.extractDomain(email);
    if (!extrairDomino) {
      return false;
    }
    return this.isSameDomain(extrairDomino, dominio) || this.isSubdomain(extrairDomino, dominio) || this.isMatchDomain(extrairDomino, dominio);
  }

  public static normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }
}