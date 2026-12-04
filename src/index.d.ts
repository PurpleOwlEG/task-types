type Person = {
    name: string;
    age: number;
    gender: 'male' | 'female';
};

type Employee = Person & { company: string };
type User = Person & { company?: never };

export function getPersons(): Person[];
export function personToString(person: User | Employee): string;
