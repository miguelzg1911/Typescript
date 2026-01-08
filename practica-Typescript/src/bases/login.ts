type User = {
    id: number;
    name: string;
    email: string;
};

const users: User[] = [
    {
        id: 1,
        name: "Miguel",
        email: "miguelzg1911@gmail.com",
    },
    {
        id: 2,
        name: "Juan",
        email: "juan@gmail.com",
    },
    {
        id: 3,
        name: "Andres",
        email: "andres@riwi.io",
    },
];

function register(name: string, email: string) {
    try {
        const userExists = users.find((user) => user.email === email);

        if (userExists) {
            throw new Error("El usuario ya existe");
        }

        const newUser: User = {
            id: users.length + 1,
            name,
            email,
        };

        users.push(newUser);
        localStorage.setItem("userGuardado", JSON.stringify(newUser));

        console.log(`Usuario registrado correctamente: ${newUser.name}`);

    } catch (error) {
        console.error((error as Error).message);
    }
}

function login(name: string, email: string) {
    try {
        const existingUser = users.find(
            (user) => user.name === name && user.email === email
        );

        if (!existingUser) {
            throw new Error("Usuario o email incorrectos");
        }

        localStorage.setItem("userGuardado", JSON.stringify(existingUser));
        console.log(`Bienvenido ${existingUser.name}`);

    } catch (error) {
        console.error((error as Error).message);
    }
}


register("Pedro", "pedro@gmail.com");
login("Miguel", "miguelzg1911@gmail.com");

