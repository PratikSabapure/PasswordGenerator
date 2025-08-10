const inputSlider = document.querySelector("[data-lengthSlider]");
const lengthDisplay = document.querySelector("[data-lengthNumber]");
const passwordDisplay = document.querySelector("[data-passwordDisplay]");
const copyBtn = document.querySelector("[data-copy]");
const copyMsg = document.querySelector("[data-copyMsg]");
const uppercaseCheck = document.querySelector("#uppercase");
const lowercaseCheck = document.querySelector("#lowercase");
const numbersCheck = document.querySelector("#numbers");
const symbolsCheck = document.querySelector("#symbols");
const indicator = document.querySelector("[data-indicator]");
const generateBtn = document.querySelector(".generateButton");
const allCheckBox = document.querySelectorAll("input[type=checkbox]"); 
const symbols = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';

// gives all the checkBoxes
let password = "";
let passwordLength = 10; //According to App default length is 10
let checkCount = 0; //initially one checkBox is selected , this is used for counting the selected checkbox 
// if checkcount >= 1 then only password will be generated
// strength circle color to grey
handleSlider(); // reflect password length on UI


//this function will  set password length and give input slider value equal to passwordlength
function handleSlider(){
    inputSlider.value = passwordLength;
    lengthDisplay.textContent = passwordLength;
}

// color change karna hai indicator ka
// shadow dena hai
// initial color should be grey
function setIndicator(color)
{
    indicator.style.backgroundColor = color;
}

function getRndInteger(min , max)
{
    return Math.floor(Math.random()* (max-min)) + min;
    // gives random number b/w min to max

}

function generateRandomNumber()
{
    // generate random number from 0 to 9 using previous function
    return getRndInteger(0,9);
}

function generateLowerCase()
{
    // gives random lowercase letter between a to z
    return String.fromCharCode(getRndInteger(97,123));
}

function generateUpperCase()
{
    // gives random lowercase letter between A to Z
    return String.fromCharCode(getRndInteger(65,91));
}

function generateSymbol()
{
    // gives random symbols create string of symbol then choose random from that
    const randNum = getRndInteger(0,symbols.length);
    return symbols.charAt(randNum);
}

function calcStrength()
{
    // by own
    let hasUpper = false;
    let hasLower = false;
    let hasNum = false;
    let hasSymbol = false;

    // for checking checkbox checked or not
    if(uppercaseCheck.checked) hasUpper = true; 
    if(lowercaseCheck.checked) hasLower = true;
    if(numbersCheck.checked)    hasNum = true;
    if(symbolsCheck.checked)    hasSymbol = true;


    if(hasLower && hasUpper && (hasNum || hasSymbol) && passwordLength >= 8)
    {
        setIndicator("#0f0");
        indicator.textContent = "";

    }
    else if((hasLower || hasUpper) && (hasNum || hasSymbol) && passwordLength>=6)
    {
        setIndicator("#ff0");
        indicator.textContent = "";
    }
    else{
        setIndicator("#f00");
        indicator.textContent = "";
    }
}

// used for copying data on clipboard
async function copyContent()
{
    // writeText for copy to clipBoard and returns promise and its a async code
    // mmay be error

    try{
    await navigator.clipboard.writeText(passwordDisplay.value);
    copyMsg.textContent = "Copied";
    }
    catch(e){
        copyBtn.textContent = "failed";
    }

    // copied show karne wala span enabled due to css
    copyMsg.classList.add("active");

    setTimeout(()=>{
        copyMsg.classList.remove("active");
    },2000);

}

// adding eventListeners
// this is used for displaying slider length on passwordLength span
inputSlider.addEventListener('input',(e)=>{
    passwordLength = e.target.value;
    handleSlider();
})

copyBtn.addEventListener('click',()=>{
    if(passwordDisplay != null)
    {
        copyContent();
    }
    else{
        copyBtn.textContent = "Input is null";
    }
})


function shufflePassword(array) {
    //Fisher Yates Method
    for (let i = array.length - 1; i > 0; i--) {
        //random J, find out using random function
        const j = Math.floor(Math.random() * (i + 1));
        //swap number at i index and j index
        const temp = array[i];
        array[i] = array[j];
        array[j] = temp;
      }

    let str = "";
    array.forEach((el) => (str += el));
    return str;
}

function handleCheckBoxChange()
{
    checkCount = 0;
    allCheckBox.forEach((checkbox) =>{
        if(checkbox.checked)
        {
            checkCount++;
        }
    })

    // special condition
if(checkCount < passwordLength)
    {
        passwordLength = checkCount;
        handleSlider();   
    }
}



allCheckBox.forEach((checkbox) =>{
    // on every change it will check all the checkboxes again and again
    checkbox.addEventListener('change',()=>{
        handleCheckBoxChange();
    });
})
generateBtn.addEventListener('click',()=>{
    generatePassword();
})


function generatePassword()
{
    if(checkCount <= 0)
    {
        return ;
    }

    if(checkCount > passwordLength)
    {
        passwordLength = checkCount;
        handleSlider();
    }

    // lets start journey to find new pass
    password = "";

    // put stuff checkbox selectd
    // if(lowercaseCheck.checked)
    // {
    //     password+= generateLowerCase();
    // }
    // if(uppercaseCheck.checked)
    // {
    //     password+= generateUpperCase();
    // }
    // if(numbersCheck.checked)
    //     {
    //         password+= generateRandomNumber();
    //     }
    //     if(symbolsCheck.checked)
    //         {
    //             password+= generateSymbol();
    //         }

    let funcArr = [];
    if(uppercaseCheck.checked)
    {
        funcArr.push(generateUpperCase);
    }
    if(lowercaseCheck.checked)
    {
        funcArr.push(generateLowerCase);
    }
    if(numbersCheck.checked)
    {
        funcArr.push(generateRandomNumber);
    }
    if(symbolsCheck.checked)
    {
        funcArr.push(generateSymbol);
    }

    for(let i=0; i<funcArr.length; i++)
    {
        password+= funcArr[i]();
    }

    // random dalna hai
    for(let i=0; i<passwordLength-funcArr.length; i++)
    {
        let randIndex = getRndInteger(0,funcArr.length);
        password+=funcArr[randIndex]();
    }
    

    // shuffle password
    shufflePassword(Array.from(password));

    // show in ui

    passwordDisplay.value = password;
    // calc strength
    calcStrength();
}