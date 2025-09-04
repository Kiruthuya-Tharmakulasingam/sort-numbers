 function sortNumbers() {
            const num1 = parseFloat(document.getElementById("num1").value);
            const num2 = parseFloat(document.getElementById("num2").value);
            const num3 = parseFloat(document.getElementById("num3").value);
            const order = document.getElementById("sortOrder").value;
            const resultBox = document.getElementById("result");

            if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
                resultBox.textContent = "Please enter all three numbers.";
                return;
            }

            let numbers = [num1, num2, num3];

            numbers.sort((a, b) => order === "asc" ? a - b : b - a);

            document.getElementById("result").textContent = "Sorted Numbers:" + " " + numbers.join(", ");
        }

        function clearFields() {
            document.getElementById("num1").value = "";
            document.getElementById("num2").value = "";
            document.getElementById("num3").value = "";
            document.getElementById("sortOrder").value = "asc";
            document.getElementById("result").textContent = "";
        }
