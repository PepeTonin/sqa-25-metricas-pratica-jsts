export function validatePassword(password: string): boolean {
  const errors: string[] = [];
  const validations = [
    upperCase,
    lowerCase,
    hasNumber,
    hasSpecial,
    minLength,
    maxLength,
    preventSequential,
    preventRepeating,
  ];

  for (const validate of validations) {
    const error = validate(password);
    if (error) {
      errors.push(error);
    }
  }

  errors.length > 0
    ? console.warn("Password validation errors:", errors)
    : null;

  return errors.length === 0;
}

function upperCase(password: string): string | null {
  const regex = /[A-Z]/;
  return regex.test(password)
    ? null
    : "A senha deve conter pelo menos uma letra maiúscula.";
}

function lowerCase(password: string): string | null {
  const regex = /[a-z]/;
  return regex.test(password)
    ? null
    : "A senha deve conter pelo menos uma letra minúscula.";
}

function hasNumber(password: string): string | null {
  const regex = /[0-9]/;
  return regex.test(password)
    ? null
    : "A senha deve conter pelo menos um número.";
}

function hasSpecial(password: string): string | null {
  const regex = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;
  return regex.test(password)
    ? null
    : "A senha deve conter pelo menos um caractere especial.";
}
function minLength(password: string): string | null {
  const min = 8;
  return password.length >= min
    ? null
    : `A senha deve ter pelo menos ${min} caracteres.`;
}

function maxLength(password: string): string | null {
  const max = 128;
  return password.length <= max
    ? null
    : `A senha deve ter no máximo ${max} caracteres.`;
}

function preventSequential(password: string): string | null {
  const sequentialPatterns = [/123/, /abc/, /qwe/, /asd/, /zxc/];
  return !sequentialPatterns.some((pattern) =>
    pattern.test(password.toLowerCase())
  )
    ? null
    : "A senha não deve conter sequências de caracteres.";
}

function preventRepeating(password: string): string | null {
  const regex = /(.)\1{2,}/;
  return !regex.test(password)
    ? null
    : "A senha não deve conter caracteres repetidos.";
}
