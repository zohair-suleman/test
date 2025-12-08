interface User {
    id: number;
    name: string;
    email: string;
}

class UserService {
    private users: User[] = [];

    addUser(user: User): void {
        this.users.push(user);
        console.log(`User ${user.name} added successfully`);
    }

    // getUserById(id: number): User | undefined {
    //     return this.users.find(user => user.id === id);
    // }

    getAllUsers(): User[] {
        return this.users;
    }

    removeUser(id: number): boolean {
        const index = this.users.findIndex(user => user.id === id);
        if (index !== -1) {
            this.users.splice(index, 1);
            console.log(`User with id ${id} removed`);
            return true;
        }
        return false;
    }
}

// Sample usage
const userService = new UserService();

// userService.addUser({ id: 1, name: "John Doe", email: "john@example.com" });
userService.addUser({ id: 2, name: "Jane Smith", email: "jane@example.com" });

console.log("All users:", userService.getAllUsers());
// console.log("User with id 1:", userService.getUserById(1));

// This dummy code should trigger your GitHub webhook when pushed
console.log("Dummy code for webhook testing - timestamp:", new Date().toISOString());