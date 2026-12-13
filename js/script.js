let logInPage  = document.getElementById("logInPage")
let mobileNumber = document.getElementById("mobileNumber")
let pinNumber = document.getElementById("pinNumber")
let logInBtn = document.getElementById("logInBtn")
let errorMsg = document.getElementById("errorMsg")
let addMoney = document.getElementById("addMoney")
let cashOut = document.getElementById("cashOut")
let transferMoney = document.getElementById("transferMoney")
let getBonous = document.getElementById("getBonous")
let payBill = document.getElementById("payBill")
let transection = document.getElementById("transection")
let pageTwo = document.getElementById("pageTwo")
let latestPayment = document.getElementById("latestPayment")
let addMoneyPart = document.getElementById("addMoneyPart")
let addMoneyBank = document.getElementById("addMoneyBank")
let accountNumber = document.getElementById("accountNumber")
let addAmount = document.getElementById("addAmount")
let accountPinNumber = document.getElementById("accountPinNumber")
let addMoneyBtn = document.getElementById("addMoneyBtn")
let availableBalance = document.getElementById("availableBalance")
let cashOutPart = document.getElementById("cashOutPart")
let agentNumber = document.getElementById("agentNumber")
let cashOutAmount = document.getElementById("cashOutAmount")
let cashOutPinNumber = document.getElementById("cashOutPinNumber")
let withdrawMoneyBtn = document.getElementById("withdrawMoneyBtn")
let transferPart = document.getElementById("transferPart")
let transferNumber = document.getElementById("transferNumber")
let transferAmount = document.getElementById("transferAmount")
let transferPin = document.getElementById("transferPin")
let sendNowBtn = document.getElementById("sendNowBtn")

 logInBtn.addEventListener("click",()=> {
    if (mobileNumber.value =="" && pinNumber.value =="") {
     errorMsg.innerText ="please enter your phone number & pin..!"
     errorMsg.style.color ="red"         
    }
    else if (mobileNumber.value == 1234567 && pinNumber.value ==1234) {
           errorMsg.innerText ="log in successful...!"
              errorMsg.style.color ="green"
              logInPage.style.display ="none"
             pageTwo.removeAttribute("hidden");
    } else{
           errorMsg.innerText ="Wrong mobile number or pin..!"
           errorMsg.style.color ="red"

    }
})

  // Add Money Part Start
addMoney.addEventListener("click",()=> {
 latestPayment.style.display = "none";
  cashOutPart.setAttribute("hidden", true); 
  addMoneyPart.removeAttribute("hidden")
   transferPart.setAttribute("hidden");
})


addMoneyBtn.addEventListener("click", () => {
                                      

  if (
    addMoneyBank.value === "" ||
    accountNumber.value === "" ||
    addAmount.value === "" ||
    accountPinNumber.value === ""
  ) {
    alert("Please enter all your details!");
    return;
  }

  if (accountNumber.value.length !== 11) {
    alert("Please enter a valid 11-digit account number!");
    return;
  }

  if (accountPinNumber.value !== "1234") {
    alert("Wrong Pin number!");
    return;
  }

  let currentBalance = Number(availableBalance.innerText);
  let amountToAdd = Number(addAmount.value);

  if (isNaN(amountToAdd) || amountToAdd <= 0) {
    alert("Please enter a valid amount!");
    return;
  }

  let newBalance = currentBalance + amountToAdd;
  availableBalance.innerText = newBalance;

  alert("Money added successfully!");

  addMoneyBank.value ="";
  accountNumber.value = "";
  addAmount.value ="";
  accountPinNumber.value ="";
});
 // Add Money Part End


//  Cash Out Part Start 
 cashOut.addEventListener("click",()=> {
  latestPayment.style.display = "none";
  addMoneyPart.setAttribute("hidden", true);
  cashOutPart.removeAttribute("hidden");
  transferPart.setAttribute("hidden", true);
 })

withdrawMoneyBtn.addEventListener("click", () => {
  if(agentNumber.value ==="" || cashOutAmount.value === "" ||  accountPinNumber.value ===""){
      alert("Please enter your all details")
  } 
  else if(agentNumber.value.length !== 11 ){
       alert("Please Enter 11-digit agent number")
  }
  else if (cashOutPinNumber.value !== "1234" ){
         alert("Wrong pin number..!")
  }
    
  let currentBalance = Number(availableBalance.innerText)
  let amountToWithdraw = Number(cashOutAmount.value)
   
  if (  amountToWithdraw > currentBalance) {
    alert("Your Balance is low..!");
  }

  let newBalance = currentBalance - amountToWithdraw
  availableBalance.innerText = newBalance;
  alert("Cash Out successful!");

  agentNumber.value = "";
  cashOutAmount.value = "";
  accountPinNumber.value = "";
})
  
//  Cash Out Part End 


// Transfer Part Start 
transferMoney.addEventListener("click",()=> {
  latestPayment.style.display = "none";
  addMoneyPart.setAttribute("hidden", true);
  cashOutPart.setAttribute("hidden", true);
  transferPart.removeAttribute("hidden");
})

sendNowBtn.addEventListener("click",()=> {
         if (transferNumber.value ==="" || transferAmount.value ==="" || transferPin.value ==="") {
           alert("please enter your all details..!"); return ;
         }

         else if (transferNumber.value.length !==11) {
           alert("please enter valid 11-digit number..!");  return ;
         }

         else if (transferPin.value !== "1234") {
          alert("Wrong Pin Number..!"); return ;
         }
          let currentBalance = Number(availableBalance.innerText);
          let moneyToTransfer = Number(transferAmount.value);

          if (moneyToTransfer > currentBalance) {
            alert("Your Available Balance is very low..!");  return ;
          }

         let newBalance = currentBalance  -  moneyToTransfer
         availableBalance.innerText = newBalance;

         alert("Money Transfer successful..!") 

        transferNumber.value ="";
        transferAmount.value ="";
        transferPin.value ="";

})
// Transfer Part End 
















