const validatePassword = (pwd, confirmPwd) => {
  if (pwd.length < 6) {
    return "La contraseña debe tener al menos 6 caracteres.";
  }

  if (pwd !== confirmPwd) {
    return "Las contraseñas no coinciden.";
  }

  if (!/[A-Z]/.test(pwd)) {
    return "La contraseña debe contener al menos una letra mayúscula.";
  }

  if (!/[0-9]/.test(pwd)) {
    return "La contraseña debe contener al menos un número.";
  }

  if (!/[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\;'/]/.test(pwd)) {
    return "La contraseña debe contener al menos un carácter especial.";
  }

  return null;
};

export default validatePassword;
