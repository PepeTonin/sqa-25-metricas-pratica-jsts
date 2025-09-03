export class EmailUtils {
  private static emailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  public static validateEmail(email: string | null | undefined): boolean {
    if (!email) {
      return false;
    }
    if (!this.emailRegex.test(email)) {
      return false;
    }

    const [local, domain] = email.split("@");
    return this.isValidLocal(local) && this.isValidDomain(domain);
  }

  private static isValidLocal(local: string): boolean {
    const maxLengthLocal = 64;
    return (
      local.length <= maxLengthLocal &&
      !local.startsWith(".") &&
      !local.endsWith(".") &&
      !local.includes("..")
    );
  }

  private static isValidDomain(domain: string): boolean {
    const maxLengthDomain = 255;
    return (
      domain.length <= maxLengthDomain &&
      domain.includes(".") &&
      !domain.startsWith(".") &&
      !domain.endsWith(".") &&
      !domain.includes("..")
    );
  }

  public static extractDomain(email: string): string | null {
    return this.validateEmail(email) ? email.split("@")[1] ?? null : null;
  }

  public static extractLocalPart(email: string): string | null {
    return this.validateEmail(email) ? email.split("@")[0] ?? null : null;
  }

  public static isFromDomain(email: string, domain: string): boolean {
    if (!this.validateEmail(email) || !domain) {
      return false;
    }

    const extractedDomain = this.extractDomain(email);
    if (!extractedDomain) {
      return false;
    }

    return this.matchDomain(
      extractedDomain.toLowerCase(),
      domain.toLowerCase()
    );
  }

  private static matchDomain(
    emailDomain: string,
    targetDomain: string
  ): boolean {
    if (emailDomain === targetDomain) {
      return true;
    }
    if (emailDomain.endsWith("." + targetDomain)) {
      return true;
    }

    const emailParts = emailDomain.split(".");
    const targetParts = targetDomain.split(".");

    if (emailParts.length < targetParts.length) {
      return false;
    }

    return (
      emailParts.slice(-targetParts.length).join(".") === targetParts.join(".")
    );
  }

  public static normalizeEmail(email: string | null | undefined): string {
    if (!email) {
      throw new Error("Email é obrigatório");
    }
    return email.trim().toLowerCase();
  }
}
