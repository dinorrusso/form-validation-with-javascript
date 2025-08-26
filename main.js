// main.js
import {matchesCountyList} from "./Countries.js" 
import { usZipCodeRegex,emailRegex, uppercaseRegex, digitRegex, specialCharsRegex  } from "./Regex.js";


const APP = {
  
  init() {
    let savedPassword = '';
    let formElements = [];
    APP.addListeners();
  },

addListeners(){
   const email = document.getElementById('email');
   email.addEventListener('input', APP.emailTestRegex);
   const country = document.getElementById('country');
   country.addEventListener('input', APP.countryTest);
   const zip = document.getElementById('postal-code');
   zip.addEventListener('input', APP.zipTestRegex)
   const password = document.getElementById('password');
   password.addEventListener('input', APP.validatePassword);
   const passwordConfirmation = document.getElementById('password-confirmation');
   passwordConfirmation.addEventListener('input', APP.validatePasswordsMatch);
   const submitButton = document.getElementById('btn-submit');
   submitButton.addEventListener('click', APP.validateForm);
   APP.formElements = [email, country, zip, password, passwordConfirmation];
},
emailTestRegex(e){
  let emailInput = e.target;
  let val = emailInput.value;
  //clear old message
  emailInput.setCustomValidity('');
  if(!emailRegex.test(String(emailInput.value))){
    emailInput.setCustomValidity("Enter a valid email address...");
    emailInput.reportValidity();
  }
},
countryTest(e) {
  let countryInput = e.target;
  let val = countryInput.value;
  countryInput.setCustomValidity('');
  const matches = matchesCountyList(val);
  
  if (matches.length === 0){
    countryInput.setCustomValidity('That does not match any countries in my list');
  } else if (matches.length > 1){
    countryInput.setCustomValidity(`do you mean one of these ${matches}`);
  } else if(matches.length === 1 && val === matches[0]){
    countryInput.setCustomValidity('');
  }
  else{
    countryInput.setCustomValidity(`do you mean ${matches}`);
  }
  countryInput.reportValidity();
},

zipTestRegex(e){
  let zipInput = e.target;
  let val = zipInput.value;
  zipInput.setCustomValidity('');
  //
  if(!usZipCodeRegex.test(String(zipInput.value))){
    zipInput.setCustomValidity("Enter a 5 or 5+4 US Zip Code");
    zipInput.reportValidity();
  }

},
validatePassword(e){

  let passwordInput = e.target;
  let val = passwordInput.value;

  passwordInput.setCustomValidity('');
  //check length
  if (val.length < 10 || val.length > 20) {

    passwordInput.setCustomValidity('password must contain between 10 and 20 characters');
    passwordInput.reportValidity();
    return;
  } 
  if (!uppercaseRegex.test(String(passwordInput.value))){
    passwordInput.setCustomValidity('password must contain at least one upper case letter');
    passwordInput.reportValidity();
    return;
  }
  if (!digitRegex.test(String(passwordInput.value))){
    passwordInput.setCustomValidity('password must contain at least one number');
    passwordInput.reportValidity();
    return;
  }
  if (!specialCharsRegex.test(String(passwordInput.value))){
    passwordInput.setCustomValidity('password must contain at least one special character from the list');
    passwordInput.reportValidity();
    return;
  }
  APP.savedPassword = passwordInput.value;
},
validatePasswordsMatch(e){
  let passwordMatchInput = e.target;
  let val = passwordMatchInput.value;

  passwordMatchInput.setCustomValidity('');
  
 if(APP.savedPassword !== val){
   passwordMatchInput.setCustomValidity('password confirmation must match entered password');
    passwordMatchInput.reportValidity();
 }

},
validateForm(e){
  let boolArray = [];
  APP.formElements.forEach(element => {
    if (!element.checkValidity()){
      console.log(element.name, ' was invalid')
    }
  });
},

}

document.addEventListener('DOMContentLoaded',
  APP.init);


