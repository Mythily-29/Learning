let main_input = document.getElementById('main_input')
let input_collection = []

function get_calc_input(a) {
   main_input.value += a.textContent
   input_collection.push(a.textContent)
}

function main_func() {
   let numbers = ''
   let temp = []
   for (let i = 0; i < input_collection.length; i++) {
      if (input_collection[i] == '+' || input_collection[i] == '-' || input_collection[i] == '/' || input_collection[i] == '*') {
         temp.push(parseFloat(numbers))
         temp.push(input_collection[i])
         numbers = ''
      }
      else {
         numbers += input_collection[i]
      }
   }
   temp.push(parseFloat(numbers))
   return calculation(temp)
}

function calculation(inputs) {
   let total = 0

   for (let i = 0; i < inputs.length; i++) {
      if (inputs[i] == '/' || inputs[i]=='%') {
         total = inputs[i - 1] / inputs[i + 1]
         inputs.splice(i - 1, 3, total)
         i--
      }
   }
   for (let i = 0; i < inputs.length; i++) {
      if (inputs[i] == '*') {
         total = inputs[i - 1] * inputs[i + 1]
         inputs.splice(i - 1, 3, total)
         i--
      }
   }
   for (let i = 0; i < inputs.length; i++) {
      if (inputs[i] == '+') {
         total = inputs[i - 1] + inputs[i + 1]
         inputs.splice(i - 1, 3, total)
         i--
      }
      else if (inputs[i] == '-') {
         total = inputs[i - 1] - inputs[i + 1]
         inputs.splice(i - 1, 3, total)
         i--
      }
   }
   if(isNaN(inputs)){
      main_input.value = 'Malformed expression';return
   }
   else{
      main_input.value = inputs
   }
   
   input_collection = String(inputs[0]).split('')
}

function remove_single_input() {
   main_input.value = main_input.value.slice(0, -1)
   input_collection.pop()
}

function input_box_clear() {
   main_input.value = ""
   input_collection = []
}

