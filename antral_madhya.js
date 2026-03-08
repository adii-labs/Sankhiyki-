let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');

solve_btn.addEventListener('click', function() {
    let fi_values_sess = sessionStorage.getItem("fi_value_Array_1");
    let fi_values_Array = fi_values_sess.split(",");
    let antral_values_sess = sessionStorage.getItem("antral_value_Array_1");
    let antral_values_Array_2 = antral_values_sess.split(",");
    let antral_values_Array_3 = [];

    for (let x_1 = 0; x_1 < antral_values_Array_2.length; x_1++) {
        let x = antral_values_Array_2[x_1].split("-");
        for (let x_2 = 0; x_2 < x.length; x_2++) {
            antral_values_Array_3.push(parseFloat(x[x_2]))
        }       
    }

    let fixi_arrey = [];
    let E_fi = 0;
    let xi_value_Arrey = [];
    let E_fixi = 0;
    x_4 = 0;
    for (let x_3 = 0; x_3 < antral_values_Array_3.length/2; x_3++) {
        let xi = (antral_values_Array_3[x_3+x_4]+antral_values_Array_3[x_3+x_4+1])/2;
        x_4++;
        xi_value_Arrey.push(xi)
    }
    for (let fx = 0; fx < xi_value_Arrey.length; fx++) {
        fixi = xi_value_Arrey[fx] * fi_values_Array[fx];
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