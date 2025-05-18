import { Icredential } from "../interfaces/CredentialInterface";

const credentials: Icredential[] = [];

let identificador: number = 1;

const cryptPass = async (text: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hash));
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
  return hashHex;
};

const checkUserExist = (username: string):void =>{
    const usernameFound: Icredential | undefined  = credentials.find(user => user.username === username)
    if (usernameFound) throw Error (`El usuario con username ${username} ya existe, por favor intente con otro nombre de usuario`)
}

export const checkUserCredential = async (username: string,  password:string)=>{
    const usernameFound: Icredential | undefined  = credentials.find(user => user.username === username)
    const cryptPassword = await cryptPass(password);
    return usernameFound?.password === cryptPassword ? usernameFound.id : undefined
}

export const getCredentialService = async (username: string, password: string): Promise<number> => {
    checkUserExist(username)
  const cryptPassword = await cryptPass(password);
  const credential = {
    id: identificador,
    username: username,
    password: cryptPassword,
  };
  credentials.push(credential);
  return identificador++;
};

// console.log(getCredentialService("catemolinab", "nomeacuerdo1"))
// console.log(credentials)
// console.log(getCredentialService("manutob", "nomeacuerdo2"))
// console.log(credentials)

// Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos. Debe retornar el ID del par de credenciales creado.
// Implementar una función que recibirá username y password, y deberá chequear si el nombre de usuario existe entre los datos disponibles y, si es así, si el password es correcto. En caso de que la validación sea exitosa, deberá retornar el ID de las credenciales. 

