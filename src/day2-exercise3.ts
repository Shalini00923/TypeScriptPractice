type UserRole= "admin"| "engineer"
// let role1: UserRole ="admin"
// let role2: UserRole = "engineer"

interface TestUser{
    username: string
    password: string
    role: UserRole

}
let adminUser: TestUser = {
    username: "admin12",
    password: "abc@123",
    role: "admin"

}
let engineerUser: TestUser = {
    username: "engineer12",
    password: "enginer@123",
    role: "engineer"
}   

console.log(adminUser.username, adminUser.role)
console.log(engineerUser.username, engineerUser.role)