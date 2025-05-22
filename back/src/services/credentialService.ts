import { EntityManager } from "typeorm";
import { CredentialModel } from "../config/data-source";
import { Credential } from "../entities/Credential.entity";
import { CustomError } from "../utils/customeError";

const cryptPass = async (text: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hash = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hash));
  const hashHex = hashArray
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
  return hashHex;
};

const checkUserExist = async (username: string): Promise<void> => {
  const usernameFound: Credential | null = await CredentialModel.findOne({
    where: { username },
  });
  if (usernameFound) throw Error(`El usuario con username ${username} ya existe, por favor intente con otro nombre de usuario`
    );
};

export const checkUserCredential = async (username: string, password: string): Promise<Credential> => {
  const credentialFound: Credential | null = await CredentialModel.findOne({
    where: { username },
  });
  const cryptPassword = await cryptPass(password);
  if (credentialFound?.password === cryptPassword) return credentialFound
  else throw new CustomError(400, `Credenciales incorrectas`)
};

export const getCredentialService = async (entityManager: EntityManager, username: string, password: string): Promise<Credential> => {
  await checkUserExist(username);
  const cryptPassword = await cryptPass(password);

  // le debo dar el modelo de la credencial para que la cree
  const newCredential = entityManager.create( Credential,{
    username,
    password: cryptPassword,
  })
  const credentialSave = await entityManager.save(newCredential)
  return credentialSave
};  

  

// console.log(getCredentialService("catemolinab", "nomeacuerdo1"))
// console.log(credentials)
// console.log(getCredentialService("manutob", "nomeacuerdo2"))
// console.log(credentials)

// Implementar una función que reciba username y password y cree un nuevo par de credenciales con estos datos. Debe retornar el ID del par de credenciales creado.
// Implementar una función que recibirá username y password, y deberá chequear si el nombre de usuario existe entre los datos disponibles y, si es así, si el password es correcto. En caso de que la validación sea exitosa, deberá retornar el ID de las credenciales.
