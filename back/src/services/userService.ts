import { UserModel } from "../config/data-source";
import { UserDTO, UserLoginDTO, UserRegisterDTO } from "../dtos/UserDTO";
import { Credential } from "../entities/Credential.entity";
import { User } from "../entities/User.entity";
import { checkUserCredential, getCredentialService } from "../services/credentialService";
import {validationUserAge} from "../utils/validationUserAge"

export const getUserService = async (): Promise<UserDTO[]> => {
  const users: User[] = await UserModel.find();
  return users;
};

export const getUserByIdService = async (
  id: number
): Promise<UserDTO | undefined> => {
  const userFound: User | null = await UserModel.findOne({
    where: {
      id: id,
    },
    relations: ["credentials"],
  });

  if (!userFound) throw Error(`El usuario con id ${id} no fue encontrado`);
  return userFound;
};

export const registerUserService = async (user: UserRegisterDTO): Promise<User>=> {
  validationUserAge(user.name, user.birthdate)
  const credentialId: Credential = await getCredentialService(user.username, user.password);
  const newUser = UserModel.create({
    name: user.name,
    email: user.email,
    nDni: user.nDni,
    birthdate: new Date(user.birthdate), // creo un new Date con el string que me va a llegar
    credentials: credentialId,
  })
 await UserModel.save (newUser);
 return newUser
};

export const loginUserService = async (userCredentials: UserLoginDTO): Promise <User| null > =>{
  const credential: Credential = await checkUserCredential(userCredentials.username, userCredentials.password)

 const userFound: User | null = await UserModel.findOne({
  where:{
    credentials: {
     id: credential.id
  }
 }
})
return userFound
}

// Implementar una función que pueda retornar el arreglo completo de usuarios.
// Implementar una función que pueda retornar un elemento del arreglo que haya sido identificado por id.
// Implementar una función que pueda crear un nuevo usuario dentro del arreglo PERO ten en cuenta que al momento de crear el usuario, debe crear su correspondiente par de credenciales llamando a la función correspondiente del servicio de credenciales. Al recibir de esta función el id de las credenciales, debe guardar el dato en la propiedad credentialsId.
