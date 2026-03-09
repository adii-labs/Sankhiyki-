// let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');
let chart = document.getElementById('chart');
// let show_no_input_1 = document.getElementById('show_no_input');
let input_count_1 = 0;

btn.addEventListener('click', function() {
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

    for (let i = 0; i < antral_values_Array.length; i++) {
        
        function write() {
            input_count_1++;
            function creat() {
                let sarni_div_creat = document.createElement('DIV');
                let sankhya_sarni_creat = document.createElement('DIV');
                let fi_sarni_creat = document.createElement('DIV');
                let fixi_sarni_creat = document.createElement('DIV');
                sankhya_sarni_creat.id = `sankhya_sarni_${input_count_1}`;
                sankhya_sarni_creat.className = "sankhya_sarni";
                fi_sarni_creat.id = `fi_sarni_${input_count_1}`;
                fixi_sarni_creat.id = `fixi_sarni_${input_count_1}`;
                sarni_div_creat.className = "sarni_box";
                sarni_div_creat.id = `sarni_box_${input_count_1}`;
                fi_sarni_creat.className = "mini_sarni";
                fixi_sarni_creat.className = "mini_sarni";
                chart.appendChild(sarni_div_creat);
                let sarni_box =  document.getElementById(`sarni_box_${input_count_1}`);
                sarni_box.appendChild(sankhya_sarni_creat);
                sarni_box.appendChild(fi_sarni_creat);    
                sarni_box.appendChild(fixi_sarni_creat);
            }
            creat();

            let sankhya_sarni = document.getElementById(`sankhya_sarni_${input_count_1}`);
            let fi_sarni = document.getElementById(`fi_sarni_${input_count_1}`);
            let fixi_sarni = document.getElementById(`fixi_sarni_${input_count_1}`);
            let fi_v = document.getElementById("fi_v");
            let fixi_v = document.getElementById("fixi_v");
            let fixi_1 = document.getElementById("fixi");
            let fi = document.getElementById("fi");
            let ans = document.getElementsByClassName("ans");
            sankhya_sarni.innerText = antral_values_Array[i];
            fi_sarni.innerText = fi_values_Array[i];
            fixi_sarni.innerText = fixi_arrey[i];
            ans[0].innerText = `माध्य = ${E_fixi/E_fi}`;
            fi_v.innerText = `∑fi = ${E_fi}`;
            fixi_v.innerText = `∑fixi = ${E_fixi}`;
            fi.innerText = E_fi;
            fixi_1.innerText = E_fixi;
            
        }
        if (isNaN(E_fixi/E_fi)) {
        }else{
            write();
        }
    }
    if (isNaN(E_fixi/E_fi)) {
            alert(`"All fields are mandatory. Please check your inputs."`);
    }else{
        let text_ans_main = document.getElementById("text_ans_main");
        text_ans_main.style.display = "flex";
        answer_txt.innerHTML = `माध्य = ${(E_fixi/E_fi).toFixed(2)}`;
        btn.disabled = true;
        add.disabled = true;
        sub.disabled = true;
        reload_btn.style.display = "block";
    }

});