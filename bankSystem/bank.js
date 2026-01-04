import BankAccount from "./classes/bankAccount.js";

class Bank {
    constructor() {
        this.accounts = []
    }
    addAcount(account) {
        this.accounts.push(account)
    }
    transfer(fromName, toName, amount) {
        this.accounts.forEach((item) => {if(item.owner === fromName) item.withdraw(amount)} )
        this.accounts.forEach((item)=>{if(item.owner === toName) item.deposit(amount)})    
        
    }
    showBalances(){
        this.accounts.forEach(item=> console.log(`owner : ${item.owner} balance :${item.balance}`))
    }
}


const p1 = new BankAccount("hagay", 20000)
const p2 = new BankAccount("jony", 10000)
const bank = new Bank();
bank.addAcount(p1)
bank.addAcount(p2)
bank.showBalances()
bank.transfer("jony","hagay", 5000)
bank.showBalances()

