let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');

solve_btn.addEventListener('click', function() {
    let fi_values_sess = sessionStorage.getItem("fi_value_Array_1");
    let fi_values_Array = fi_values_sess.split(",");
    let antral_values_sess = sessionStorage.getItem("antral_value_Array_1");
    let antral_values_Array = antral_values_sess.split(",");

    let fixi_arrey = [];
    let E_fixi = 0;
    let E_fi = 0;
    for (let fx = 0; fx < antral_values_Array.length; fx++) {
        fixi = antral_values_Array[fx] * fi_values_Array[fx];
        fixi_arrey.push(fixi);
    }
    fixi_arrey.forEach( function(value){  
        E_fixi = E_fixi + parseFloat(value)
    })
    fi_values_Array.forEach(function(value){
        E_fi = E_fi + parseFloat(value);
    });

    answer_txt.style.display = "block";
    answer_txt.innerHTML = "माध्य = "+E_fixi/E_fi; 
})