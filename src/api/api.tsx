export interface User {
    id: number,
    name: string;
  email: string;
}

const base_URL = "https://jsonplaceholder.typicode.com/users";

export const getUsers = async (): Promise<User[]> => {
    const res = await fetch(base_URL);
    const data = await res.json();
  
    return data.map(({ id, name, email }: any) => ({ id, name, email }));
  };

