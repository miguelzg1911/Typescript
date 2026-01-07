type user = {
    id: number,
    name: string,
    email: string
};

const users: user[] = [
    {
        id: 1,
        name: 'Miguel',
        email: 'miguelzg1911@gmail.com'
    },
    {
        id: 2,
        name: 'Juan',
        email: 'juan@gmail.com'
    },
    {
        id: 3,
        name: 'Andres',
        email: 'andres@riwi.io'
    }
];

function login(name:string, email:string){
    try {
        const existingUser = users.find(u => u.name === name && u.email === email);

        if (existingUser){
            console.log(`Bienvenido ${existingUser.name}, login exitoso`);

            localStorage.setItem("userGuardado", JSON.stringify(existingUser));
        }

    } catch (error) {
        console.error('EL usuario no se encuentra');
    }
};


function register(name:string, email:string){
    try {
        let newUser: user = { id: users.length + 1, name, email };
        users.push(newUser);

        localStorage.setItem("userGuardado", JSON.stringify(newUser));
        console.log(`Usuario registrado: ${newUser.name}, ${newUser.email}`);

    } catch (error) {
        console.error('Error al registrar el usuario, intentalo de nuevo...');
    }
}



register();
login('Miguel', 'miguelzg1911@gmail.com');

