// // 單行註解：記錄這段程式在做什麼
// console.log("早班報到"); // 印出：早班報到
// console.log("準備開店"); // 印出：準備開店

// /* 多行註解
//    可以跨好幾行說明 */
// console.log("今日特餐已上架"); // 印出：今日特餐已上架

// Console.log("大寫 C 會找不到"); // 錯誤：ReferenceError
// ========================================================
// 下面兩種用了保留字，取消註解會出現 SyntaxError：
// let return = "今日特餐";
// let if = 120;

// // 改成一般英文名稱就能正常執行（下一頁會正式學 let）
// let dishName = "今日特餐";
// let dishPrice = 120;
// console.log(dishName, dishPrice); // 印出：今日特餐 120
// ========================================================
// const shopName = "小虎食堂";
// let portions = 2;
// console.log(shopName, portions); // 印出：小虎食堂 2

// portions = portions + 1;
// console.log(portions); // 印出：3

// // shopName = "新店名"; // 錯誤：TypeError
// ========================================================
// // 慣例：多個英文單字用小駝峰（camelCase）
// const dailySpecial = "番茄燉牛肉";
// let tableCount = 6;
// const _note = "晚班補貨";

// // 舊寫法 var，在舊教材會看到；這門課統一用 const 與 let
// var legacyPrice = 180;
// console.log(dailySpecial, tableCount); // 印出：番茄燉牛肉 6
// console.log(_note, legacyPrice); // 印出：晚班補貨 180
// ========================================================
// console.log(typeof 18); // 印出：number
// console.log(typeof "晚班"); // 印出：string
// console.log(typeof true); // 印出：boolean
// console.log(typeof undefined); // 印出：undefined
// console.log(typeof null); // 印出：object
// ========================================================
// const Name = "石小虎";
// const shift = '晚班';
// const greeting = `${Name}，今天上${shift}`;

// console.log(greeting); // 印出：石小虎，今天上晚班
// console.log(Name.length); // 印出：3
// console.log(greeting.length); // 印出：9
// ========================================================
// const price = 120;
// const taxRate = 0.05;
// console.log(typeof price, typeof taxRate); // 印出：number number
// console.log(price * 2 + 30); // 印出：270
// console.log((price + 30) * 2); // 印出：300
// console.log(0.1 + 0.2); // 印出：0.30000000000000004
// console.log("特餐" * 2); // 印出：NaN
// console.log(typeof NaN); // 印出：number
// ========================================================
// const isOpen = true;
// const isSoldOut = false;
// let nextShift;
// let couponNote = null;

// console.log(isOpen, isSoldOut); // 印出：true false
// console.log(nextShift); // 印出：undefined
// console.log(couponNote); // 印出：null
// console.log(typeof "true"); // 印出：string
// ========================================================
// console.log(80 + 20); // 印出：100
// console.log("80" + 20); // 印出：8020
// console.log(20 + "80"); // 印出：2080
// console.log(Number("80") + 20); // 印出：100
// console.log(String(80) + "元"); // 印出：80元
// console.log(Number("特餐")); // 印出：NaN
// ========================================================
// let bowls = 10;
// bowls += 5;
// console.log(bowls); // 印出：15
// console.log(bowls % 4); // 印出：3

// const price = 120;
// const total = price * 2 - 20;
// console.log(total); // 印出：220
// console.log(total >= 200); // 印出：true
// console.log(bowls < 10); // 印出：false
// ========================================================
// const orderCount = 2;
// const inputText = "2";

// console.log(orderCount === inputText); // 印出：false 型別不同
// console.log(orderCount == inputText); // 印出：true 偷換型號
// console.log(orderCount !== inputText); // 印出：true 偷換型號
// console.log(orderCount === Number(inputText)); // 印出：true
// console.log(0 == ""); // 印出：true
// console.log(0 === ""); // 印出：false
// // 避免用==，建議用===,!===
// ========================================================
// const isOpen = true;
// const hasStock = false;
// const isMember = true;
// const total = 180;

// console.log(isOpen && hasStock); // 印出：false
// console.log(isMember || total >= 300); // 印出：true
// console.log(!hasStock); // 印出：true
// console.log(isOpen && !hasStock); // 印出：true
// ========================================================
// const hour = 22;
// let Status = "";

// if (hour >= 11 && hour < 21) {
//     Status = "營業中";
// } else if (hour < 10) {
//     Status = "尚未營業";
// } else if (hour >= 22 && hour <= 24) {
//     Status = "宵夜";
// } else {
//     Status = "休息中";
// }
// console.log(Status); // 印出：營業中
// ========================================================
// const meal = "午餐";
// let notice = "";
// switch (meal) {
//   case "午餐":
//     notice = "供應今日特餐";
//     break;
//   case "晚餐":
//     notice = "供應主廚套餐";
//     break;
//   default:
//     notice = "目前休息中";
// }
// console.log(notice); // 印出：供應今日特餐
// ========================================================
// const hour = 12;
// const isOpen = hour >= 11 && hour < 21;
// const Status = isOpen ? "營業中" : "休息中";
// console.log(Status); // 印出：營業中

// const meal = hour < 15 ? "午餐" : "晚餐";
// console.log(meal); // 印出：午餐
// ========================================================
// function openShop() {
//     console.log("打開電燈"); // 印出：打開電燈
//     console.log("掛上營業中"); // 印出：掛上營業中
// }

// console.log("宣告完了，還沒呼叫"); // 印出：宣告完了，還沒呼叫
// openShop();
// ========================================================
// let word = "早上"
// console.log(sayHello(word));
// word = "中午";

// function sayHello(message) {
//     let value = ""
//     switch (message) {
//         case "早上":
//             value = "Good morning";
//             break;
//         case "中午":
//             notice = "Good afternoon";
//             break;
//         case "晚上":
//             notice = "Good evening";
//             break;
//         default:
//             notice = "Good night";
//     }
//     return value;
// }
// ========================================================
// function calcTotal(price, count) {
//     return price * count;
// }

// function makeNote(dish) {
//     const text = `今日特餐：${dish}`;
// }

// console.log(calcTotal(120, 2)); // 印出：240
// console.log(calcTotal(85, 3)); // 印出：255
// console.log(makeNote("咖哩飯")); // 印出：undefined

// ========================================================
// const shop = "小虎食堂";
// const isOpen = true;
// if (isOpen) {
//   let dish = "咖哩飯";
//   console.log(shop); // 印出：小虎食堂
//   console.log(dish); // 印出：咖哩飯
// }
// console.log(shop); // 印出：小虎食堂
// console.log(dish); // 錯誤：ReferenceError
// ========================================================
let input = 10;
// console.log(isbig(input));
let result = isbig(input);
console.log(result);
console.log(isbigfun(input));

function isbig(val1) {
    let fixedValue = 100
    return val1 > fixedValue ? "you win" : "you lose";
}

function isbigfun(val1) {
    let fixedValue = 100
    if (val1 >fixedValue) {
        return "you win";
    }else{
        return "you lose";
    }
}