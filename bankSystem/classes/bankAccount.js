export default class BankAccount {
    constructor(owner, balance) {
        this.owner = owner
        this.balance = balance
    }
    deposit(amount) {
        this.balance += amount
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount
        }
        else {
            throw new Error("not enough money")
        }
    }
}