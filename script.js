// Function to sum an array of numbers
function sumArray(numbers) {
  return numbers.reduce((accumulator, current) => accumulator + current, 0);
}

// Function to handle input, parse it, and display the sum
function calculateSum() {
  // Get the input string from the input field
  const input = document.getElementById("numbersInput").value;

  // Convert the comma-separated string into an array of numbers
  const numbers = input.split(",").map(Number);

  // Calculate the sum
  const total = sumArray(numbers);

  // Display the result in the output div
  const output = document.getElementById("output");
  output.textContent =  `Results: ${total}`;
}
