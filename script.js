/**
 * 100 JavaScript Coding Challenges
 * قم بكتابة منطق الفنكشن تحت كل وصف
 */

// --- الأساسيات (1-20) ---

// 1. فنكشن تعيد مجموع رقمين
function sum(a, b) {
    return a + b;
}
console.log('sum(5, 3) =', sum(5, 3));

// 2. فنكشن تعيد حاصل ضرب رقمين
function multiply(a, b) {
    return a * b;
}
console.log('multiply(5, 3) =', multiply(5, 3));

// 3. فنكشن تتحقق إذا كان الرقم زوجياً (تعيد true أو false)
function isEven(n) {
    if (n % 2 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log('isEven(4) =', isEven(4));

// 4. فنكشن تتحقق إذا كان الرقم فردياً
function isOdd(n) {
    if (n % 2 !== 0) {
        return true;
    } else {
        return false;
    }
}
console.log('isOdd(4) =', isOdd(4));

// 5. فنكشن تحول السنوات إلى أيام (بافتراض السنة 365 يوم)
function yearsToDays(years) {
    return years * 365;
}
console.log('yearsToDays(2) =', yearsToDays(2));

// 6. فنكشن تأخذ العمر وتعيد "Adult" إذا كان 18 فما فوق، وغير ذلك "Minor"
function checkAge(age) {
    if (age >= 180) {
        return "Adult";
    } else {
        return "Minor";
    }
}
console.log('checkAge(20) =', checkAge(20));

// 7. فنكشن تعيد القيمة المطلقة لرقم (Absolute Value)
function getAbs(n) {
    if (n < 0) {
        return -n;
    } else {
        return n;
    }
}
console.log('getAbs(-5) =', getAbs(-5));

// 8. فنكشن تحول الساعات إلى ثوانٍ
function hoursToSeconds(hours) {
    return hours * 3600;
}
console.log('hoursToSeconds(2) =', hoursToSeconds(2));

// 9. فنكشن تحسب مساحة المثلث (القاعدة * الارتفاع / 2)
function triangleArea(base, height) {
    return (base * height) / 2;
}
console.log('triangleArea(5, 4) =', triangleArea(5, 4));

// 10. فنكشن تعيد باقي قسمة رقمين
function remainder(a, b) {
    return a % b;
}
console.log('remainder(10, 3) =', remainder(10, 3));


// 11. فنكشن تتحقق إذا كان الرقم يقبل القسمة على 10
function isDivisibleByTen(n) {
    if (n % 10 === 0) {
        return true;
    } else {
        return false;
    }
}
console.log('isDivisibleByTen(20) =', isDivisibleByTen(20));

// 12. فنكشن تعيد مكعب الرقم (n^3)
function cube(n) {
    return n * n * n;
}
console.log('cube(3) =', cube(3));


// 13. فنكشن تأخذ الاسم وتعيد رسالة ترحيب "Hello [name]"
function greet(name) {
    return "Hello" + name;
}
console.log('greet("Ali") =', greet("Ali"));

// 14. فنكشن تتحقق إذا كان النص فارغاً
function isEmpty(str) {
    if (str.length === 0) {
        return true;
    } else {
        return false;
    }
}
console.log('isEmpty("") =', isEmpty(""));

// 15. فنكشن تعيد طول النص (عدد الحروف)
function strLength(str) {
    return str.length;
}
console.log('strLength("Hello") =', strLength("Hello"));

// 16. فنكشن تقارن بين نصين وتعيد true إذا كانا متطابقين
function compareStrings(str1, str2) {
    if (str1 === str2) {
        return true;
    } else {
        return false;
    }
}
console.log('compareStrings("abc","abc") =', compareStrings("abc","abc"));

// 17. فنكشن تعيد الرقم الأصغر بين رقمين
function getMin(a, b) {
    if (a < b) {
        return a;
    } else {
        return b;
    }
}
console.log('getMin(5,3) =', getMin(5,3));

// 18. فنكشن تعيد الرقم الأكبر بين رقمين
function getMax(a, b) {
    if (a > b) {
        return a;
    } else {
        return b;
    }
}
console.log('getMax(5,3) =', getMax(5,3));


// 19. فنكشن تحول الكيلومتر إلى متر
function kmToMeters(km) {
    return km * 1000;
}
console.log('kmToMeters(3) =', kmToMeters(3));

// 20. فنكشن تحول السليزيوس إلى فهرنهايت
function celsiusToFahrenheit(c) {
    return (c * 9 / 5) + 32;
}
console.log('celsiusToFahrenheit(0) =', celsiusToFahrenheit(0));

// --- المصفوفات والنصوص (21-40) ---

// 21. فنكشن تعيد أول عنصر في المصفوفة
function getFirstElement(arr) {
    if (arr.length === 0) {
        return null;
    } else  {
     return arr[0];
    }
}
console.log('getFirstElement([1,2,3]) =', getFirstElement([1,2,3]));

// 22. فنكشن تعيد آخر عنصر في المصفوفة
function getLastElement(arr) {
    if (arr.length === 0) {
        return null;
    } else {
        return arr[arr.length - 1];
    }
}
console.log('getLastElement([1,2,3]) =', getLastElement([1,2,3]));

// 23. فنكشن تعيد مجموع كل الأرقام في المصفوفة
function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}
console.log('sumArray([1,2,3,4]) =', sumArray([1,2,3,4]));

// 24. فنكشن تعيد متوسط أرقام المصفوفة
function averageArray(arr) {
    if (arr.length === 0) {
        return 0;
    } else {
        let sum = 0;
        for (let i = 0; i < arr.length; i++) {
            sum += arr[i];
        }
        return sum / arr.length;
    }
}
console.log('averageArray([1,2,3,4]) =', averageArray([1,2,3,4]));

// 25. فنكشن تبحث عن عنصر داخل المصفوفة وتعيد true إذا وجد
function findElement(arr, elem) {
    for (let i = 0; i< arr.length; i++) {
        if (arr[i] == elem) {
            return true;
        }
    }
    return false;
}
console.log('findElement([1,2,3],2) =', findElement([1,2,3],2));

// 26. فنكشن تعيد مصفوفة جديدة تحتوي على الأرقام الزوجية فقط من المصفوفة الأصلية
function filterEvens(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] % 2 == 0) {
            result.push(arr[i]);
        }
    }
    return result;
}
console.log('filterEvens([1,2,3,4]) =', filterEvens([1,2,3,4]));

// 27. فنكشن تعكس ترتيب المصفوفة
function reverseArray(arr) {
    let result = [];
    for (let i = arr.length -1; i >= 0; i--) {
        result.push(arr[i]);
    }
    return result;
}
console.log('reverseArray([1,2,3]) =', reverseArray([1,2,3]));

// 28. فنكشن تعكس النص (مثال: "abc" تصبح "cba")
function reverseString(str) {
    let result = "";
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
}
console.log('reverseString("abc") =', reverseString("abc"));

// 29. فنكشن تحول جميع حروف النص إلى حروف كبيرة (Uppercase)
function toUpper(str) {
    if (str === "") {
        return "";
    } else {
        return str.toUpperCase();
    }
}
console.log('toUpper("hello") =', toUpper("hello"));

// 30. فنكشن تحذف المسافات من بداية ونهاية النص
function trimString(str) {
    if (str === "") {
        return "";
    } else {
        return str.trim();
    }
}
console.log('trimString("  hello  ") =', trimString("  hello  "));

// 31. فنكشن تدمج مصفوفتين في مصفوفة واحدة
function mergeArrays(arr1, arr2) {
    return [...arr1, ...arr2];
}
console.log('mergeArrays([1,2],[3,4]) =', mergeArrays([1,2],[3,4]));

// 32. فنكشن تعيد أكبر رقم في مصفوفة
function findMax(arr) {
    return Math.max(...arr);
}
console.log('findMax([1,5,3]) =', findMax([1,5,3]));

// 33. فنكشن تعيد أصغر رقم في مصفوفة
function findMin(arr) {
    return Math.min(...arr);
}
console.log('findMin([1,5,3]) =', findMin([1,5,3]));

// 34. فنكشن تحسب عدد مرات تكرار حرف معين في نص
function countChar(str, char) {
    return str.split("").filter(c => c === char).length;
}
console.log('countChar("hello","l") =', countChar("hello","l"));

// 35. فنكشن تحول النص إلى مصفوفة كلمات
function splitToWords(str) {
    return str.split(" ");
}
console.log('splitToWords("hello world") =', splitToWords("hello world"));

// 36. فنكشن تتحقق إذا كانت المصفوفة تحتوي على رقم سالب
function hasNegative(arr) {
    return arr.some(num => num < 0);
}
console.log('hasNegative([1,-2,3]) =', hasNegative([1,-2,3]));

// 37. فنكشن تعيد مصفوفة تحتوي على أطوال الكلمات في مصفوفة نصوص
function wordsLengths(arr) {
    return arr.map(word => word.length);
}
console.log('wordsLengths(["hi","world"]) =', wordsLengths(["hi","world"]));

// 38. فنكشن تحول مصفوفة من الأرقام إلى نصوص
function numsToStrings(arr) {
    return arr.map(num => num.toString());
}
console.log('numsToStrings([1,2,3]) =', numsToStrings([1,2,3]));

// 39. فنكشن تعيد النص مكرر n من المرات
function repeatStr(str, n) {
    return str.repeat(n);
}
console.log('repeatStr("hi",3) =', repeatStr("hi",3));

// 40. فنكشن تحذف العنصر الأخير من المصفوفة وتعيد المصفوفة الجديدة
function removeLast(arr) {
    return arr.slice(0, -1);
}
console.log('removeLast([1,2,3]) =', removeLast([1,2,3]));



// --- المنطق والعمليات المتوسطة (41-60) ---

// 41. فنكشن تحسب مضروب الرقم (Factorial)
function factorial(n) {
    return n <= 1 ? 1 : n * factorial(n - 1);
}
console.log('factorial(5) =', factorial(5));

// 42. فنكشن تولد رقماً عشوائياً بين 1 و 10
function randomTen() {
    return Math.floor(Math.random() * 10) + 1;
}
console.log('randomTen() =', randomTen());


// 43. فنكشن تتحقق إذا كان النص ينتهي بحرف معين
function endsWith(str, char) {
    return str.endsWith(char);
}
console.log('endsWith("hello","o") =', endsWith("hello","o"));

// 44. فنكشن تحسب عدد حروف العلة (a, e, i, o, u) في نص
function countVowels(str) {
    return str.split("").filter(ch => "aeiouAEIOU".includes(ch)).length;
}
console.log('countVowels("hello") =', countVowels("hello"));

// 45. فنكشن تحذف العناصر المكررة من المصفوفة
function removeDuplicates(arr) {
    return [...new Set(arr)];
}
console.log('removeDuplicates([1,2,2,3]) =', removeDuplicates([1,2,2,3]));

// 46. فنكشن ترتب المصفوفة تصاعدياً
function sortAsc(arr) {
    return [...arr].sort((a, b) => a - b);
}
console.log('sortAsc([3,1,2]) =', sortAsc([3,1,2]));

// 47. فنكشن ترتب المصفوفة تنازلياً
function sortDesc(arr) {
    return [...arr].sort((a, b) => b - a);
}
console.log('sortDesc([3,1,2]) =', sortDesc([3,1,2]));

// 48. فنكشن تتحقق إذا كانت الكلمة "Palindrome" (تقرأ من الجهتين نفس الشيء)
function isPalindrome(str) {
    let clean = str.toLowerCase();
    return clean === clean.split("").reverse().join("");
}
console.log('isPalindrome("madam") =', isPalindrome("madam"));

// 49. فنكشن تحول أول حرف من كل كلمة إلى حرف كبير// 49. تحويل أول حرف من كل كلمة إلى حرف كبير
function capitalizeWords(str) {
    return str
        .split(" ") 
        .map(word => word[0]?.toUpperCase() + word.slice(1)) 
        .join(" "); 
}
console.log('capitalizeWords("hello world") =', capitalizeWords("hello world"));

// 50. الأرقام المشتركة بين مصفوفتين
function getIntersection(arr1, arr2) {
    return arr1.filter(num => arr2.includes(num));
}
console.log('getIntersection([1,2,3],[2,3,4]) =', getIntersection([1,2,3],[2,3,4]));

// 51. تحويل الرقم إلى ثنائي
function decimalToBinary(n) {
    return n.toString(2);
}
console.log('decimalToBinary(5) =', decimalToBinary(5));

// 52. حساب عدد الكلمات في جملة
function wordCount(str) {
    return str.trim().split(/\s+/).length;
}
console.log('wordCount("Hello world!") =', wordCount("Hello world!"));

// 53. استبدال كلمة بكلمة أخرى
function replaceWord(str, oldW, newW) {
    return str.split(oldW).join(newW);
}
console.log('replaceWord("I like butterflies","butterflies","dolphins") =', replaceWord("I like butterflies","butterflies","dolphins"));

// 54. التحقق إذا كان الرقم أولياً
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log('isPrime(7) =', isPrime(7));

// 55. إعادة أسماء المستخدمين من مصفوفة كائنات
function getNames(users) {
    return users.map(u => u.name);
}
console.log('getNames([{name:"Ali"},{name:"Lena"}]) =', getNames([{name:"Ali"},{name:"Lena"}]));

// 56. حساب العمر من سنة الميلاد
function calcAge(birthYear) {
    return new Date().getFullYear() - birthYear;
}
console.log('calcAge(2000) =', calcAge(2000));

// 57. توليد لون سداسي عشري عشوائي
function randomHexColor() {
    return "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
}
console.log('randomHexColor() =', randomHexColor());

// 58. التحقق إذا كانت المصفوفة مرتبة تصاعدياً
function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) return false;
    }
    return true;
}
console.log('isSorted([1,2,3]) =', isSorted([1,2,3]));

// 59. دمج كائنين
function mergeObjects(obj1, obj2) {
    return { ...obj1, ...obj2 };
}
console.log('mergeObjects({a:1},{b:2}) =', mergeObjects({a:1},{b:2}));

// 60. مجموع أرقام عدد معين
function sumDigits(n) {
    return n
        .toString()
        .split("")
        .reduce((sum, digit) => sum + Number(digit), 0);
}
console.log('sumDigits(123) =', sumDigits(123));



// --- المستوى المتقدم والمعالجة (61-80) ---

// 61. فنكشن تقوم بعمل "Flatten" لمصفوفة ثنائية الأبعاد (تحويلها لمصفوفة واحدة)
function flattenArray(arr) {
   return arr.flat();
}
console.log('flattenArray([[1,2],[3,4]]) =', flattenArray([[1,2],[3,4]]));

// 62. فنكشن تنفذ تأخيراً زمنياً (Promise) لمدة معينة
function delay(ms) {
     return new Promise(resolve => setTimeout(resolve, ms));
}


// 63. فنكشن تسحب بيانات من رابط (API) باستخدام fetch (Async/Await)
async function fetchData(url) {
     const response = await fetch(url);
  return await response.json();
}

// 64. فنكشن تحول كائن إلى Query String (مثال: {a:1, b:2} -> "a=1&b=2")
function objectToQueryString(obj) {
     return Object.keys(obj)
     .map(key => key + '=' + obj[key])
     .join('&');
}
console.log('objectToQueryString({a:1,b:2}) =', objectToQueryString({a:1,b:2}));
    
// 65. فنكشن تتحقق إذا كان كائنان متساويين في المحتوى (Deep Comparison)
function deepEqual(obj1, obj2) {
    return JSON.stringify(obj1) === JSON.stringify(obj2)
}
console.log('deepEqual({a:1},{a:1}) =', deepEqual({a:1},{a:1}));

// 66. فنكشن تعيد مصفوفة من الأرقام الفريدة فقط (التي لم تتكرر أبداً)
function uniqueOnly(arr) {
     return arr.filter(x => arr.indexOf(x) === arr.lastIndexOf(x));
}
console.log('uniqueOnly([1,2,2,3]) =', uniqueOnly([1,2,2,3]));

// 67. فنكشن تقوم بتقسيم مصفوفة إلى أجزاء صغيرة (Chunking)
function chunkArray(arr, size) {
      let result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}
console.log('chunkArray([1,2,3,4,5],2) =', chunkArray([1,2,3,4,5],2));

// 68. فنكشن تحسب الفرق بالأيام بين تاريخين
function daysBetween(date1, date2) {
    const diff = Math.abs(new Date(date2) - new Date(date1));
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
console.log('daysBetween("2026-01-01","2026-01-16") =', daysBetween("2026-01-01","2026-01-16"));

// 69. فنكشن تقوم بعمل "Debounce" لفنكشن أخرى
function debounce(func, wait) {
    let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}
const debounced = debounce(() => console.log('Debounced!'), 500);
debounced();

// 70. فنكشن تحول النص من camelCase إلى snake_case
function camelToSnake(str) {
    return str.replace(/[A-Z]/g, m => "_" + m.toLowerCase());
}
console.log('camelToSnake("helloWorld") =', camelToSnake("helloWorld"));

// 71. فنكشن تعيد أكثر عنصر تكراراً في مصفوفة
function mostFrequent(arr) {
     const map = {};
  arr.forEach(x => map[x] = (map[x] || 0) + 1);
  return Object.keys(map).reduce((a, b) => map[a] > map[b] ? a : b);
}
console.log('mostFrequent([1,2,2,3]) =', mostFrequent([1,2,2,3]));

// 72. فنكشن تخفي أرقام البطاقة الائتمانية عدا آخر 4 أرقام
function maskCard(number) {
   return String(number).slice(-4).padStart(String(number).length, "*");  
}
console.log('maskCard("1234567812345678") =', maskCard("1234567812345678"));

// 73. فنكشن تتحقق إذا كان النص يحتوي على أرقام فقط
function isNumeric(str) {
    return str.split('').every(char => char >= '0' && char <= '9');
}
console.log('isNumeric("12345") =', isNumeric("12345"));


// 74. فنكشن تحول الحروف الكبيرة لصغيرة والعكس في نص
function swapCase(str) {
     return str.split('')
     .map(c => c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase())
     .join('');
}
console.log('swapCase("Hello") =', swapCase("Hello"));

// 75. فنكشن تحسب قيمة الفائدة البسيطة (P * R * T / 100)
function simpleInterest(p, r, t) {
     return (p * r * t) / 100;
}
console.log('simpleInterest(1000,5,2) =', simpleInterest(1000,5,2));

// 76. فنكشن تعيد مصفوفة بأسماء المفاتيح (Keys) الموجودة في الكائن
function getKeys(obj) {
     return Object.keys(obj);
}
console.log('getKeys({a:1,b:2}) =', getKeys({a:1,b:2}));

// 77. فنكشن تعيد مصفوفة بالقيم (Values) الموجودة في الكائن
function getValues(obj) {
    return Object.values(obj);
}
console.log('getValues({a:1,b:2}) =', getValues({a:1,b:2}));

// 78. فنكشن تحول المصفوفة إلى كائن (Index هو المفتاح)
function arrayToObject(arr) {
     return { ...arr };
}
console.log('arrayToObject([10,20,30]) =', arrayToObject([10,20,30]));

// 79. فنكشن تولد سلسلة فيبوناتشي حتى الرقم n
function fibonacci(n) {
    let res = [0, 1];
  for (let i = 2; i < n; i++) res.push(res[i-1] + res[i-2]);
  return res;
}
console.log('fibonacci(6) =', fibonacci(6));

// 80. فنكشن تتحقق إذا كان الرقم هو "Perfect Square" (له جذر تربيعي صحيح)
function isPerfectSquare(n) {
     return Math.sqrt(n) % 1 === 0;
}
console.log('isPerfectSquare(16) =', isPerfectSquare(16));


// --- تحديات إضافية وشاملة (81-100) ---

// 81. فنكشن تحذف القيم "Falsy" من المصفوفة (null, undefined, 0, "")
function compact(arr) {
     return arr.filter(Boolean);
}
console.log('compact([0,1,false,"",null,2]) =', compact([0,1,false,"",null,2]));

// 82. فنكشن تعيد الفرق بين مصفوفتين
function arrayDiff(arr1, arr2) {
    return arr1.filter(x => !arr2.includes(x));
}
console.log('arrayDiff([1,2,3],[2,3]) =', arrayDiff([1,2,3],[2,3]));

// 83. فنكشن تحول الوقت من نظام 12 ساعة إلى 24 ساعة
function timeConvert12to24(timeStr) {
       let [time, modifier] = [timeStr.slice(0, -2), timeStr.slice(-2)];
  let [hours, minutes] = time.split(':');
  if (hours === '12') {hours = '00'};
  if (modifier === 'PM') {hours = parseInt(hours, 10) + 12};
  return `${hours}:${minutes}`;
}
console.log('timeConvert12to24("02:30PM") =', timeConvert12to24("02:30PM"));

// 84. فنكشن تحسب عدد الأيام المتبقية حتى نهاية السنة
function daysUntilYearEnd() {
     const today = new Date();
  const end = new Date(today.getFullYear(), 11, 31);
  return Math.ceil((end - today) / (1000 * 60 * 60 * 24));
}
console.log('daysUntilYearEnd() =', daysUntilYearEnd());

// 85. فنكشن تعيد أصغر رقم موجب مفقود في مصفوفة أرقام
function firstMissingPositive(arr) {
     let i = 1;
  while (arr.includes(i)) i++;
  return i;
}
console.log('firstMissingPositive([1,2,0]) =', firstMissingPositive([1,2,0]));

// 86. فنكشن تحسب تكرار الكلمات في نص وتعيدها في كائن
function wordFrequency(str) {
     let counts = {};
  str.split(' ').forEach(word => counts[word] = (counts[word] || 0) + 1);
  return counts;
}
console.log('wordFrequency("hello world hello") =', wordFrequency("hello world hello"));

// 87. فنكشن تقوم بعمل Shuffle (تبديل عشوائي) لعناصر المصفوفة
function shuffle(arr) {
    return arr.sort(() => Math.random() - 0.5);
}
console.log('shuffle([1,2,3,4]) =', shuffle([1,2,3,4]));

// 88. فنكشن تتحقق إذا كان النص بصيغة إيميل صحيح (Regex)
function isValidEmail(email) {
     return email.includes("@") && email.includes(".");
}
console.log('isValidEmail("test@example.com") =', isValidEmail("test@example.com"));

// 89. فنكشن تحول مصفوفة كائنات إلى جدول CSV (نصي)
function toCSV(data) {
    const headers = Object.keys(data[0]).join(',');
  const rows = data.map(obj => Object.values(obj).join(','));
  return [headers, ...rows].join('\n');
}
console.log('toCSV([{a:1,b:2},{a:3,b:4}]) =\n', toCSV([{a:1,b:2},{a:3,b:4}]));

// 90. فنكشن تأخذ رقم وتعيده مع فواصل الآلاف (مثال: 1000 -> 1,000)
function formatNumber(n) {
     return n.toLocaleString();
}
console.log('formatNumber(1000000) =', formatNumber(1000000));

// 91. فنكشن تعيد مصفوفة من أرقام عشوائية غير مكررة
function uniqueRandoms(count, min, max) {
     let set = new Set();
  while(set.size < count) set.add(Math.floor(Math.random() * (max - min + 1)) + min);
  return [...set];
}
console.log('uniqueRandoms(5,1,10) =', uniqueRandoms(5,1,10));


// 92. فنكشن تتحقق إذا كانت السنة كبيسة (Leap Year)
function isLeapYear(year) {
     return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
console.log('isLeapYear(2024) =', isLeapYear(2024));


// 93. فنكشن تعيد اسم اليوم من تاريخ معين (مثلاً "Monday")
function getDayName(date) {
     return new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
}
console.log('getDayName("2026-01-16") =', getDayName("2026-01-16"));


// 94. فنكشن تقوم بتقليص النص (Truncate) إذا زاد عن حد معين مع إضافة نقاط
function truncate(str, limit) {
      return str.length > limit ? str.slice(0, limit) + '...' : str;
}
console.log('truncate("Hello World",5) =', truncate("Hello World",5));


// 95. فنكشن تحسب المسافة بين نقطتين في المستوى الإحداثي (x1, y1) و (x2, y2)
function distance(x1, y1, x2, y2) {
     return Math.hypot(x2 - x1, y2 - y1);
}
console.log('distance(0,0,3,4) =', distance(0,0,3,4));

// 96. فنكشن تعيد الحرف الأكثر تكراراً في نص
function maxChar(str) {
     return mostFrequent(str.split(''));
}
console.log('maxChar("hello world") =', maxChar("hello world"));


// 97. فنكشن تتحقق إذا كان المصفوفة تحتوي على مصفوفات فرعية
function hasSubArray(arr) {
     return arr.some(Array.isArray);
}
console.log('hasSubArray([1,[2,3],4]) =', hasSubArray([1,[2,3],4]));

// 98. فنكشن تحسب مجموع الأرقام الفردية فقط في مصفوفة
function sumOdds(arr) {
      return arr.filter(n => n % 2 !== 0).reduce((a, b) => a + b, 0);
}
console.log('sumOdds([1,2,3,4,5]) =', sumOdds([1,2,3,4,5]));

// 99. فنكشن تحول النص إلى URL Slug (مثال: "Hello World" -> "hello-world")
function toSlug(str) {
     return str.toLowerCase().split(' ').join('-');
}
console.log('toSlug("Hello World") =', toSlug("Hello World"));

// 100. فنكشن تعيد رقم عشوائي كمعرف (UUID) بسيط
function generateId() {
      return Math.random().toString(36).slice(2, 9);
}
console.log('generateId() =', generateId());

