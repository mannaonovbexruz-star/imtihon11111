const num1 = +prompt("1-raqamni kiriting");
if (isNaN(num1)) {
  alert("Iltimos, son kiriting");
} else {
  const operation = +prompt("Amalni tanlang:\n1) + \n2) - \n3) * \n4) /");
  const num2 = +prompt("2-raqamni kiriting");
  if (isNaN(num2)) {
    alert("EE Bot Son kirit bot buma");
  } else {
    let result;
    let operationSymbol;

    if (operation === 1) {
      result = num1 + num2;
      operationSymbol = '+';
    } 
     else if (operation === 4) {
      if (num2 === 0) {
        alert("0 ga bo'lib bo'lmaydi");
      } else {
        result = num1 / num2;
        operationSymbol = '/';
      }
    } else {
      alert("Notog'ri amal tanlandi");
    }

    if (result !== undefined) {
      const newTag = document.createElement("div");
    newTag.className =
  "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 " +
  "flex justify-center items-center gap-2 bg-yellow-300 w-[500px] h-80 " +
  "hover:bg-blue-500 text-center text-6xl rounded-lg shadow-lg p-2 border-2 border-black bg-red-500";

 
      newTag.textContent = `Natija: ${num1} ${operationSymbol} ${num2} = ${result}`;

      document.body.appendChild(newTag);
      alert("Javob: " + result);
    }
  }
}