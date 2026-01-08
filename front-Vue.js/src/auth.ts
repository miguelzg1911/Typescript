export type User = {
    id: number;
    name: string;
    email: string;
};

const STORAGE_KEY = "users";

function getUsers(): User[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
};

function saveUsers(users: User[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}


// const users: User[] = [
//     { id: 1, name: "Miguel", email: "miguelzg1911@gmail.com" },
//     { id: 2, name: "Juan", email: "juan@gmail.com" },
//     { id: 3, name: "Samuel", email: "samuel@gmail.com" }
// ];

export function register(name: string, email: string) {
    try {
        const users = getUsers();

        const userExists = users.find(user => user.email === email);
        if (userExists) 
            throw new Error("El usuario ya existe");

        let newUser: User = {
            id: users.length + 1,
            name,
            email,
        };

        users.push(newUser);
        saveUsers(users);

        localStorage.setItem("userGuardado", JSON.stringify(newUser));

    } catch (error) {
        throw error;
    }
}

export function login(name: string, email: string) {
    try {
        const users = getUsers();

        const user = users.find(u => u.name === name && u.email === email);
        if (!user) 
            throw new Error("Datos incorrectos");

        localStorage.setItem("userGuardado", JSON.stringify(user));
        
    } catch (error) {
        throw error;
    }
}

export function getAllUsers(): User[] {
    return getUsers();
}    

export function logout() {
  localStorage.removeItem("userGuardado");
  location.reload();
}


