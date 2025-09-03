interface RegrasSenha {
  minLength: number;
  maxLength: number;
  requireUppercase: boolean;
  requireLowercase: boolean;
  requireNumbers: boolean;
  requireSymbols: boolean;
  preventSequential: boolean;
  preventRepeating: boolean;
}

export function validatePassword(senha: string): boolean {
  const regrasSenha = {
    minLength: 8,
    maxLength: 128,
    requireUppercase: true,
    requireLowercase: true,
    requireNumbers: true,
    requireSymbols: true,
    preventSequential: true,
    preventRepeating: true,
  };

  const errosSenha: string[] = [];

  validarTamanhoSenha(senha, regrasSenha, errosSenha);
  validarVersaoSenha(senha, regrasSenha, errosSenha);
  validarNumerosSimbolosSenha(senha, regrasSenha, errosSenha);
  validarRegraSenha(senha, regrasSenha, errosSenha);

  return errosSenha.length === 0;
}

function validarTamanhoSenha(senha: string, regrasSenha: RegrasSenha, errosSenha: string[]){
  if (senha.length < regrasSenha.minLength) {
    errosSenha.push(`Senha deve ter pelo menos ${regrasSenha.minLength} caracteres`);
  }
  if (regrasSenha.maxLength && senha.length > regrasSenha.maxLength) {
    errosSenha.push(`Senha deve ter no máximo ${regrasSenha.maxLength} caracteres`);
  }
}

function validarVersaoSenha(senha: string, regrasSenha: RegrasSenha, errosSenha: string[]){
  if (regrasSenha.requireUppercase && !/[A-Z]/.test(senha)) {
    errosSenha.push("Senha deve conter pelo menos uma letra maiúscula");
  }
  if (regrasSenha.requireLowercase && !/[a-z]/.test(senha)) {
    errosSenha.push("Senha deve conter pelo menos uma letra minúscula");
  }
}

function validarNumerosSimbolosSenha(senha: string, regrasSenha: RegrasSenha, errosSenha: string[]){
  if (regrasSenha.requireNumbers && !/\d/.test(senha)) {
    errosSenha.push("Senha deve conter pelo menos um número");
  }
  if (regrasSenha.requireSymbols && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha)){
    errosSenha.push("Senha deve conter pelo menos um caractere especial");
  }
}

function validarRegraSenha(senha: string, regrasSenha: RegrasSenha, errosSenha: string[]){
  if (regrasSenha.preventSequential) {
    const padraoSenha: RegExp[] = [/123/, /abc/, /qwe/, /asd/, /zxc/];
    for (const padrao of padraoSenha) {
      if (padrao.test(senha.toLowerCase())) { errosSenha.push("Senha não deve conter sequências");
        break;
      }
    }
  }
  if (regrasSenha.preventRepeating) {if (/(.)\1{2,}/.test(senha))
    { errosSenha.push("Senha não deve ter caracteres repetidos em excesso");}
  }
}