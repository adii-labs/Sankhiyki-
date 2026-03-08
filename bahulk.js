let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');

solve_btn.addEventListener('click', function() {
    let fi_values_sess = sessionStorage.getItem("fi_value_Array_1");
    let fi_values_Array = fi_values_sess.split(",");
    let antral_values_sess = sessionStorage.getItem("antral_value_Array_1");
    let antral_values_Array_2 = antral_values_sess.split(",");
    let l;
    let h;
    let ans;
    let max_fi_index = 0;
    let max_fi = fi_values_Array[0];

    for (let fi = 1; fi < fi_values_Array.length; fi++) {
        if (parseFloat(fi_values_Array[fi]) > max_fi) {
            max_fi = fi_values_Array[fi];
            max_fi_index = fi;
        }     
    }

    function l_val() {
        max_antral = antral_values_Array_2[max_fi_index].split("-");
        l = parseFloat(max_antral[0]);
        h = parseFloat(max_antral[1]) - l;
    } l_val();

    if (max_fi_index == 0 ) {
        ans = l + (((fi_values_Array[max_fi_index]) / ((2*fi_values_Array[max_fi_index]) - fi_values_Array[max_fi_index+1])) * h);
    }
    else if (max_fi_index == ((fi_values_Array.length)-1)){
        ans = l + (((fi_values_Array[max_fi_index] - fi_values_Array[max_fi_index-1]) / ((2*fi_values_Array[max_fi_index]) - fi_values_Array[max_fi_index-1])) * h);
    }
    else{
        ans = l + (((fi_values_Array[max_fi_index] - fi_values_Array[max_fi_index-1]) / ((2*fi_values_Array[max_fi_index]) - fi_values_Array[max_fi_index+1] - fi_values_Array[max_fi_index-1])) * h);
    } 

    answer_txt.style.display = "block";
    answer_txt.innerHTML = "बहुलक = "+ ans; 
})