let studentNames = [];
let mathGrades = [];
let englishGrades = [];
let historyGrades = [];
let computerGrades = [];
let averages = [];

// 3 სტუდენტის მონაცემები
for (let i = 0; i < 3; i++) {
  let name = prompt("შეიყვანე სტუდენტის სახელი:");
  studentNames.push(name);

  let math = Number(prompt(name + " - მათემატიკა (0-100):"));
  let eng = Number(prompt(name + " - ინგლისური (0-100):"));
  let hist = Number(prompt(name + " - ისტორია (0-100):"));
  let comp = Number(prompt(name + " - ინფორმატიკა (0-100):"));

  mathGrades.push(math);
  englishGrades.push(eng);
  historyGrades.push(hist);
  computerGrades.push(comp);

  let avg = (math + eng + hist + comp) / 4;
  averages.push(avg);
}

let bestAvg = averages[0];
let bestIndex = 0;

for (let i = 1; i < averages.length; i++) {
  if (averages[i] > bestAvg) {
    bestAvg = averages[i];
    bestIndex = i;
  }
}

function subjectAverage(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum / arr.length;
}

let passedCount = 0;
for (let i = 0; i < averages.length; i++) {
  if (averages[i] >= 70) {
    passedCount++;
  }
}

console.log(" სკოლის ელექტრონული ჟურნალი ");
for (let i = 0; i < 3; i++) {
  console.log(
    studentNames[i] +
      " | საშუალო: " +
      averages[i].toFixed(2)
  );
}

console.log(" საუკეთესო სტუდენტი:", studentNames[bestIndex]);
console.log(" მათემატიკის საშუალო:", subjectAverage(mathGrades).toFixed(2));
console.log(" ინგლისურის საშუალო:", subjectAverage(englishGrades).toFixed(2));
console.log("ისტორიის საშუალო:", subjectAverage(historyGrades).toFixed(2));
console.log(" ინფორმატიკის საშუალო:", subjectAverage(computerGrades).toFixed(2));
console.log(" საშუალო ≥ 70 აქვს:", passedCount, "სტუდენტს");












// მეორე

let productNames = [];
let productPrices = [];
let productQuantities = [];
let cartProducts = [];
let cartQuantities = [];

// 5 პროდუქტის დამატება
for (let i = 0; i < 5; i++) {
  productNames.push(prompt("პროდუქტის სახელი:"));
  productPrices.push(Number(prompt("ფასი:")));
  productQuantities.push(Number(prompt("რაოდენობა საწყობში:")));
}

// პროდუქტების სია
console.log("🛍️ პროდუქტების სია:");
for (let i = 0; i < productNames.length; i++) {
  console.log(
    i + " - " +
    productNames[i] +
    " | ფასი: " +
    productPrices[i] +
    " | რაოდენობა: " +
    productQuantities[i]
  );
}

// მაქსიმუმ 3 პროდუქტის არჩევა
for (let i = 0; i < 3; i++) {
  let index = Number(prompt("აირჩიე პროდუქტის ნომერი (ან -1 დასრულება):"));
  if (index === -1) break;

  let qty = Number(prompt("რამდენი გინდა?"));

  if (qty <= productQuantities[index]) {
    cartProducts.push(index);
    cartQuantities.push(qty);
    productQuantities[index] -= qty;
  } else {
    alert("❌ საკმარისი რაოდენობა არ არის");
  }
}

// ჩეკის გამოთვლა
let total = 0;

console.log("🧾 ჩეკი:");
for (let i = 0; i < cartProducts.length; i++) {
  let idx = cartProducts[i];
  let price = productPrices[idx] * cartQuantities[i];
  total += price;

  console.log(
    productNames[idx] +
      " x" +
      cartQuantities[i] +
      " = " +
      price +
      "₾"
  );
}

// ფასდაკლება
if (total > 100) {
  let discount = total * 0.1;
  total -= discount;
  console.log("💸 ფასდაკლება 10%:", discount.toFixed(2) + "₾");
}

console.log("💰 სულ გადასახდელი:", total.toFixed(2) + "₾");
