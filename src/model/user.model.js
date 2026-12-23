const { readDatabase, writeDatabase } =  require("../configuration/database");

const {randomUUID} = require("crypto");

class UserModel {
    
    static async getAllUsers() {
        const users = await readDatabase();
        return users;
    }

    static async getUserById(id) {
        const db =  await readDatabase();
        const user = db.find((user) => user.id === id) || null;
        return user;
    }

    static async createUser(userData) {
        const db = await readDatabase();
        const newUser = {
            id: randomUUID(),
            ...userData,
            createdAt: new Date().toISOString(),    
            updatedAt: new Date().toISOString()
        };
        db.push(newUser);
        await writeDatabase(db);
        return newUser;
    }

    static async updateUser(id, userData) {
        const db = await readDatabase();
        const userIndex = db.findIndex((user) => user.id === id);
        if (userIndex === -1) 
            return null;
        
        db[userIndex] = { 
            ...db[userIndex],
             ...userData, 
             updatedAt: new Date().toISOString() };
        await writeDatabase(db);
        return db[userIndex];
    }

    static async deleteUser(id) {
        const db = await readDatabase();
        const userIndex = db.findIndex((user) => user.id === id);
        if (userIndex === -1) return null;
        const [deletedUser] = db.splice(userIndex, 1);
        await writeDatabase(db);
        return deletedUser;
    }
}