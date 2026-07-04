function calculateOrder() {

const menu = {
  coffee:         { name:"ドリップコーヒー" ,   price: 300, kcal:5,    time:3},
  latte:          { name: "カフェラテ",        price: 380, kcal:150,  time:4},
  caramel:        { name:"キャラメルマキアート", price:640 , kcal:250,  time:5},
  matcha:         { name: "抹茶ラテ",          price: 550, kcal:350,  time:6},
  topping_whip:   { name: " ホイップクリーム",  price: 60, kcal:90,  time:0},
  topping_choco:  { name: "チョコチップ",  price: 80, kcal:60,  time:0},
 food_donut:      { name: "ドーナツ",  price: 280, kcal:220,  time:1},
 food_sandwich:   { name: "サンドイッチ",  price: 520, kcal:420,  time:8},

}
let totalPrice = 0;
let totalKcal = 0;
let timeList = [];
//割引判定
let hasDrink = false;
let hasFood = false;

const name = document.getElementById("nickname").value 
//未記入時の処理
if(name.trim()=== ""){
  alert("お名前を入力してください")
  return;
}

const drinkIds = ['coffee', 'latte', 'caramel', 'matcha'];
    drinkIds.forEach(id => {
        if (document.getElementById(id).checked) {
            totalPrice += menu[id].price;
            totalKcal += menu[id].kcal;
            timeList.push(menu[id].time);
            hasDrink = true;
        }
    });

const extraSize = parseInt(document.getElementById("size").value);
totalPrice += extraSize
 if (extraSize === 200) totalKcal += 50; 

const toppingIds =['topping_whip', 'topping_choco']
toppingIds.forEach(id => {
  if(document.getElementById(id).checked){
    totalPrice += menu[id].price;
    totalKcal += menu[id].kcal;
    timeList.push(menu[id].time);
  }

})
const foodsIds =['food_donut', 'food_sandwich']
foodsIds.forEach(id => {
  if(document.getElementById(id).checked){
    totalPrice += menu[id].price;
    totalKcal += menu[id].kcal;
    timeList.push(menu[id].time);
    hasFood = true;
  }

})
//セット割引
if(hasDrink && hasFood){
  totalPrice -= 50;
}

const walkTime = Math.round(totalKcal / 7);

const waitTime = timeList.length > 0 ? Math.max(...timeList):0;

const resultArea = document.getElementById("result-area");
const resultContent = document.getElementById("result-content")

resultContent.innerHTML = `
        <p class="fs-4">注文を受け付けました。しばらくお待ちください。<strong>${name}</strong>さん。</p>
       <div class="row text-center g-3 mb-5">
    <div class="col-4">
        <div class="rounded-circle border border-4 border-warning d-flex flex-column align-items-center justify-content-center" style="width: 120px; height: 120px; margin: 0 auto; background-color: #fffde7;">
            <small class="fw-bold">合計金額</small>
            <span class="fs-5 fw-bold text-dark">${totalPrice}円</span>
        </div>
    </div>
    <div class="col-4">
        <div class="rounded-circle border border-4 border-danger d-flex flex-column align-items-center justify-content-center" style="width: 120px; height: 120px; margin: 0 auto; background-color: #ffebee;">
            <small class="fw-bold">総カロリー</small>
            <span class="fs-5 fw-bold text-danger">${totalKcal}kcal</span>
        </div>
    </div>
    <div class="col-4">
        <div class="rounded-circle border border-4 border-success d-flex flex-column align-items-center justify-content-center" style="width: 120px; height: 120px; margin: 0 auto; background-color: #e8f5e9;">
            <small class="fw-bold">待ち時間</small>
            <span class="fs-5 fw-bold text-success">約${waitTime}分</span>
        </div>
    </div>
</div>
        <div class="alert alert-warning border-danger">
            <strong>🔥：</strong><br>
            このカロリーを消費するには、早歩きで <strong>${walkTime}分</strong> 街をウォーキングする必要があります。
        </div>
    `;


resultArea.style.display = 'block';
resultArea.scrollIntoView({ behavior: 'smooth' });
}
