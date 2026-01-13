/*
Using client-side JavaScript only (/public/js/form_process.js), you will add an event listener and then listen for the form's submit event; when the form is submitted, you will:

1. Prevent the default behavior of the form.

2. Get the value of the input text element.  
    You should be expecting a variable number of arrays typed into the input separated by commas:  For example: [3, 0, 1, 2, 4], [1, 2, 8, 15], [6, 3, 10, 25, 29]

    All array elements should be whole numbers (negative and 0 are allowed), no decimals. If any of the elements in any of the arrays is not a whole number, you will display an error on the page in the paragraph element that has the id of "error"

    Each array should have at least one element that is a whole number (negative and 0 are allowed), no decimals. (so no empty arrays)

    You can ignore any extra commas between array inputs for example, inputting: [3, 0, 1, 2, 4],, [1, 2, 8, 15], [6, 3, 10, 25, 29], 

    There should be at least one array inputted. 

    If there is/are empty element(s) in the ANY of the arrays that were inputted, you must display an error and not continue.  For example, inputting: [3, 0, 1, , 4], [1, 2, 8, 15] [6, 3, 10, 25, 29]

3. You will then return a single array that has all the values from the arrays inputted sorted from lowest to highest number with no duplicates (so unique elements).  For example:  If our input was: [3, 0, 1, 2, 4], [1, 2, 8, 15], [6, 3, 10, 25, 29] You would return:  [0, 1, 2, 3, 4, 6, 8, 10, 15, 25, 29]

4. Add a list item to the #input_sorted list of result of the sort you have just completed. You will alternate the class for each list item using the classes is-odd and is-even (described below), starting with is-odd first.


If the user does not have a value for the input when they submit, you should not continue processing and instead should inform them of an error somehow or if they enter anything besides an single array or a list of arrays.

Do not forget to hide the error paragraph if the input was valid.  So for example, if I enter in input that is invalid, the application will how the error paragraph with text explaining the issue; for example "Input cannot just be spaces!".  Then if I re-input the input, but this time it was valid, the error paragraph should get hidden. (look at the Simple Dom Example from Lecture 8's lecture code to see an example of that)

YOU MUST USE THE SAME EXACT NAME/ID ATTRIBUTES AS STATED IN THE ASSIGNMENT, THE GRADING SCRIPT WILL BE LOOKING FOR THESE ELEMENTS BY ID AND NAME SO IF YOU DO NOT NAME THEM EXACTLY WHAT IS STATED, YOU WILL GET THE POINTS OFF FOR IT. 

You can use either the DOM API or jQuery (or a mix of both) for the assignment. 


*/
const arraySortForm = document.getElementById('arraySortForm');
const errorText = document.getElementById('error');
const formInput = document.getElementById('array_input');
const submitButton = document.getElementById('submitButton');
const output = document.getElementById('input_sorted');
let listLength = 0;

arraySortForm.addEventListener('submit', (event) => {
    event.preventDefault();

    errorText.style.display = 'none';

    if(!formInput || formInput.value.trim().length === 0){
        displayError("Input cannot be left empty!");
        return;
    }

    const rebuilt = rebuildString(formInput.value.trim());
    if(!rebuilt){
        displayError("Input must be at least one array or a list of arrays seperated by commas!");
        return;
    }

    const unsortedArray = checkStringArray(rebuilt);
    if(unsortedArray.length === 0){
        displayError("Arrays must contain only whole numbers!");
        return;
    }
    
    const sortedArray = sortArray(unsortedArray);
    const formattedArray = formatOutput(sortedArray);

    const newArray = document.createElement("li");
    newArray.appendChild(document.createTextNode(formattedArray));

    listLength++;
    if(listLength % 2 == 0)
        newArray.classList.add("is-even");
    else newArray.classList.add("is-odd");

    output.appendChild(newArray);

});




function displayError(message) {
    errorText.innerHTML = message;
    errorText.style.display = 'block';
};

function rebuildString(string){
    const arrays = string.split('],');
    let newString = "";

    //Case for Single Entry
    if(arrays.length === 1){
        if(string.lastIndexOf('[') === 0 && string.indexOf(']') === string.length-1)
            return arrays[0].slice(1, arrays[0].length-1);
        else return "";
    }
  
    //If first char isn't [ then fail otherwise add the array content
    if(arrays[0][0] !== '[')
        return "";
    else newString += arrays[0].slice(1) + ","; 
  
    //For the middle entries ignore space and comma and add contents when [ is reached
    for(let o = 1; o < arrays.length-1; o++){
        for(let i = 0; i < arrays[o].length; i++){
            if(arrays[o][i] !== ',' && arrays[o][i] !== ' ' && arrays[o][i] !== "[")
                return "";
            if(arrays[o][i] === '['){
                newString += arrays[o].slice(i+1) + ",";
                break;
            }
        }
    }

    //Last entry
    if(arrays[arrays.length-1][arrays[arrays.length-1].length-1] !== ']')
        return "";
    for(let i = 0; i < arrays[arrays.length-1].length-1; i++){
        if(arrays[arrays.length-1][i] !== ',' && arrays[arrays.length-1][i] !== ' ' && arrays[arrays.length-1][i] !== "[")
            return "";
        if(arrays[arrays.length-1][i] === '['){
            newString += arrays[arrays.length-1].slice(i+1, arrays[arrays.length-1].length-1);
            break;
        }
    }

    return newString;

};

function checkStringArray(string){
    const toArray = [];
    const numberList = string.split(',')
    for(let i = 0; i < numberList.length; i++){
        numberList[i] = numberList[i].trim();
        if(!numberList[i] )
            return [];
        const num = Number(numberList[i]);
        if(!Number.isInteger(num))
            return [];
        toArray.push(num);
    }
    return toArray;
};

function sortArray(arr){
    arr.sort(function (a,b) { return a - b;});
    const dedupe = [];
    for(let i = 0; i < arr.length; i++){
        if(!dedupe.includes(arr[i]))
            dedupe.push(arr[i]);
    }
    return dedupe;
};

function formatOutput(arr){
    let output = "[";
    for(let i = 0; i < arr.length-1; i++)
        output += arr[i] + ", ";
    output += arr[arr.length-1] + "]";
    return output;
}