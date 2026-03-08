let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');

solve_btn.addEventListener('click', function() {
    let fi_values_sess = sessionStorage.getItem("fi_value_Array_1");
    let fi_values_Array = fi_values_sess.split(",");
    let antral_values_sess = sessionStorage.getItem("antral_value_Array_1");
    let antral_values_Array_2 = antral_values_sess.split(",");
    let E_fi = 0;
    let l;
    let h;
    let ans;
    let cf = [];
    let tamp_cf = 0;
    let max_fi_index = 0;
    let max_fi = fi_values_Array[0];

    fi_values_Array.forEach(function(value){
        E_fi = E_fi + parseFloat(value);
    });
    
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

    for (let i_cf = 0; i_cf < fi_values_Array.length; i_cf++) {
        tamp_cf = tamp_cf + parseFloat(fi_values_Array[i_cf]);
        cf.push(tamp_cf);  
    }
    if (max_fi_index == 0) {
        ans = l+ ((E_fi/2) / parseFloat(max_fi)) * h;      
    }
    else {
        ans = l+ ((((E_fi/2) - cf[max_fi_index-1])) / parseFloat(max_fi)) * h;      
    }

    answer_txt.style.display = "block";
    answer_txt.innerHTML = "माध्यिका  = "+ ans; 
})