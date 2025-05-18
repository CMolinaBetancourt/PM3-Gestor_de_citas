import { UserDTO, UserRegisterDTO } from "../dtos/UserDTO";
import { Iuser } from "../interfaces/UserInterface";
import {getCredentialService} from "../services/credentialService"

const users:Iuser[] = []

let identificador: number = 1;

export const getUserService = async (): Promise<UserDTO[]> => {
  const nuevoArray = users.map(user => {
    const objetoUser = {
      id: user.id,
      name: user.name,
      email: user.email,
    };
    return objetoUser;
  });
  return nuevoArray;
};

export const getUserByIdService = async (id:number): Promise<UserDTO | undefined> => {
    const userFound = users.find (user => user.id === id)
    if (!userFound) throw Error (`El usuario con id ${id} no fue encontrado`)
    return userFound
} 

export const registerUserService = async (user: UserRegisterDTO) => {
    const credentialId = await getCredentialService (user.name, user.password)
    const newUser: Iuser ={
        id: identificador++,
        name: user.name,
        email: user.email,
        nDni: user.nDni,
        birthdate: new Date (user.birthdate),// creo un new Date con el string que me va a llegar
        credentialsId: credentialId
    }
    users.push(newUser)
    return newUser
}


// Implementar una función que pueda retornar el arreglo completo de usuarios.
// Implementar una función que pueda retornar un elemento del arreglo que haya sido identificado por id.
// Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario, debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales. Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId.