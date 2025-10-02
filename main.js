let display = "";
let is_calc = false; //まだ計算されていない

window.onload = function () {
  result = document.getElementById('display');
};

const ZERO = "0";
const DOUBLE_ZERO = "00";
const DOT = ".";
const DOT_ZERO = "0.";

function ac_number() {
  result.value = ZERO;
  is_calc = false;
}

function input_number(val) { 

  if (is_calc) {
    result.value = ZERO;
    is_calc = false;
  }

  if (val == DOT && is_num_last()) {
    result.value += DOT_ZERO
    return;
  }

  if (val == DOT && result.value.includes(DOT)) {
    return;
  }

 if (result.value == ZERO) { // 電卓の初期値が0の時
    if (val == ZERO || val == DOUBLE_ZERO) {
      result.value = ZERO; // 0 や 00 を入力しても 0 のまま
    } else if (val == DOT) {
      result.value = DOT_ZERO; // 小数点なら 0. を表示
    } else {
      result.value = val; // 「0,00,0.」以外なら入力された値に置き換える
    }
  } else {
    result.value += val; // 現在の値が 0 以外なら追加
  }
}

const START_NUMBER = 0;
const LAST_NUMBER = -1;

function num_number(val){  //「＋,ー,*,/」が入力されて．．．
  if(is_calc)  is_calc = false; //もし計算結果が出てたらリセットされる
  
  if(is_num_last()){  //もし最後の文字が演算子の場合．．．
    result.value = result.value.slice(START_NUMBER,LAST_NUMBER) + val; //左端～右端の1文字を除いた部分を取り出して演算子を付け足す
  } else {  //最後の文字が演算子以外だったら
    result.value += val;  //演算子を付け足す
  }
}

function answer_number() {  //イコールがクリックされた時．．．
  if(is_num_last())  result.value = result.value.slice(START_NUMBER,LAST_NUMBER);  //最後の文字が演算子の場合

  let temp =  new Function("return " + result.value)(); 

  if(temp == Infinity || Number.isNaN(temp)){     //temp には計算した結果が入る
    result.value = "Error";  
  }else{
    result.value = temp;
    is_calc = true;
  }
}

function is_num_last(){
  return ["+","-","*","/"].includes(result.value.toString().slice(LAST_NUMBER));
}
