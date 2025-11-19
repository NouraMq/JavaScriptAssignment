function factorial(n) {
  if (n < 0) {
    return "لا يوجد مضروب للأعداد السالبة";
  }
  let result = 1;              // نبدأ من 1 لأن مضروب 0 هو 1
  for (let i = 1; i <= n; i++) {
    result *= i;               // نضرب القيمة الحالية في الرقم i
  }
  return result;
}

// تجربة البرنامج
console.log(factorial(5));     // النتيجة: 120 (5*4*3*2*1)
console.log(factorial(0));     // النتيجة: 1
console.log(factorial(-3));    // النتيجة: "لا يوجد مضروب للأعداد السالبة"
