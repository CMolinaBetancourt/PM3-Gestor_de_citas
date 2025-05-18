// esta es la info que me va a llegar cuando el usuario se registre, el DTO me firma esta información
export interface UserRegisterDTO {
  name: string;
  nDni: number;
  email: string;
  birthdate: Date;
  username: string;
  password: string;
}

export interface UserLoginDTO {
  username: string;
  password: string;
}

export interface UserDTO {
  id: number;
  name: string;
  email: string;
}
