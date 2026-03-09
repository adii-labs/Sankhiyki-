let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');
let chart = document.getElementById('chart');
let input_count_1 = 0;

solve_btn.addEventListener('click', function() {
    let fi_values_sess = sessionStorage.getItem("fi_value_Array_1");
    let fi_values_Array = fi_values_sess.split(",");
    let antral_values_sess = sessionStorage.getItem("antral_value_Array_1");
    let antral_values_Array_2 = antral_values_sess.split(",");
    let l;
    let h;
    let f0_v;
    let f2_v;
    let ans_bahulk;
    let max_fi_index = 0;
    let max_fi = fi_values_Array[0];
    let text_ans_main = document.getElementById("text_ans_main");
    let denominator = document.getElementById("denominator");
    let denominator_1 = document.getElementById("denominator_1");
    let denominator_2 = document.getElementsByClassName("denominator_2");
    let numerator = document.getElementById("numerator");
    let numerator_1 = document.getElementsByClassName("numerator_1");
    let middle_v = document.getElementsByClassName("middle_v");
    let ans = document.getElementsByClassName("ans");
    let h_v = document.getElementById("h");
    let h_v_2 = document.getElementsByClassName("h_2");
    let l_v = document.getElementById("l");
    let l_v_2 = document.getElementsByClassName("l_2");
    let f0 = document.getElementById("f0");
    let f1 = document.getElementById("f1");
    let f2 = document.getElementById("f2");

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

    
    
    function main_cal() {
        
        f1_v = (fi_values_Array[max_fi_index]);

        function short() {
            for (let i = 0; i < 5; i++) {
                l_v_2[i].innerText = `${l} + `;   
            }
            for (let i = 0; i < 4; i++) {
                h_v_2[i].innerText = ` × ${h}`; 
            }
            f0.innerText = `f0 = ${f0_v}`;
            f2.innerText = `f2 = ${f2_v}`;
            numerator.innerText = `${f1_v} - ${f0_v}`;
            denominator.innerText = `2 × ${f1_v} - ${f0_v} - ${f2_v}`;
        }

        function write_1() {
            
            if (max_fi_index == 0 ) {
                short();
                numerator_1[0].innerText = (f1_v);
                numerator_1[1].innerText = (f1_v);
                denominator_1.innerText =  `${f1_v*2} - ${f2_v}`;
                denominator_2[0].innerText = ((2*f1_v) - f2_v);
                middle_v[0].innerText += f1_v / ((2*f1_v) - f2_v);
                middle_v[1].innerText += (f1_v / ((2*f1_v) - f2_v) * h);
            }
            else if (max_fi_index == ((fi_values_Array.length)-1)){
                short();
                numerator_1[0].innerText = (f1_v - f0_v);
                numerator_1[1].innerText = (f1_v - f0_v);
                denominator_1.innerText =  `${f1_v*2} - ${f0_v}`;
                denominator_2[0].innerText = ((2*f1_v) - f0_v);
                middle_v[0].innerText += (f1_v - f0_v) / ((2*f1_v) - f0_v);
                middle_v[1].innerText += ((f1_v - f0_v) / ((2*f1_v) - f0_v) * h);
            }
            else{
                short();
                numerator_1[0].innerText = (f1_v - f0_v);
                numerator_1[1].innerText = (f1_v - f0_v);
                denominator_1.innerText =  `${f1_v*2} - ${(Number(f2_v) + Number(f0_v))}`;
                denominator_2[0].innerText = ((2*f1_v) - f0_v - f2_v);
                middle_v[0].innerText += (f1_v - f0_v) / ((2*f1_v) - f0_v - f2_v);
                middle_v[1].innerText += ((f1_v - f0_v) / ((2*f1_v) - f0_v - f2_v) * h);
            }
        }

        function cal() {
            if (max_fi_index == 0 ) {
                f0_v = 0;
                f2_v = fi_values_Array[max_fi_index+1];
            }
            else if (max_fi_index == ((fi_values_Array.length)-1)){
                f2_v = 0;
                f0_v = fi_values_Array[max_fi_index-1];
                ans_bahulk = l + ((f1_v - f0_v) / ((2*f1_v) - f0_v) * h);
            }
            else{
                f2_v = fi_values_Array[max_fi_index+1];
                f0_v = fi_values_Array[max_fi_index-1];
                ans_bahulk = l + ((f1_v - f0_v) / ((2*f1_v) - f0_v - f2_v) * h);
            }
        }
        cal();


        for (let i = 0; i < fi_values_Array.length; i++) {
            
            function write() {
                input_count_1++;
                
                function creat(){
                    let sarni_div_creat = document.createElement('DIV');
                    let sankhya_sarni_creat = document.createElement('DIV');
                    let fi_sarni_creat = document.createElement('DIV');
                    sarni_div_creat.id = `sarni_box_${input_count_1}`;
                    sarni_div_creat.className = "sarni_box";
                    sankhya_sarni_creat.id = `sankhya_sarni_${input_count_1}`;
                    sankhya_sarni_creat.className = "sankhya_sarni";
                    fi_sarni_creat.id = `fi_sarni_${input_count_1}`;
                    fi_sarni_creat.className = "mini_sarni";
                    chart.appendChild(sarni_div_creat);
        
                    let sarni_box =  document.getElementById(`sarni_box_${input_count_1}`);
                    sarni_box.appendChild(sankhya_sarni_creat);
                    sarni_box.appendChild(fi_sarni_creat);    
                }
                creat();
                
                let sankhya_sarni = document.getElementById(`sankhya_sarni_${input_count_1}`);
                let fi_sarni = document.getElementById(`fi_sarni_${input_count_1}`);
                sankhya_sarni.innerText = antral_values_Array[i];
                fi_sarni.innerText = fi_values_Array[i];
            }

            if (isNaN(ans_bahulk)) {
                alert(`"All fields are mandatory. Please check your inputs."`);
                return;
            }else{
                write();
            }
        }
        if (isNaN(ans_bahulk)) {
        }else{
            write_1();
            text_ans_main.style.display = "flex";
            l_v.innerText = `l = ${l}`;
            h_v.innerText = `h = ${h}`;
            f1.innerText = `f1 = ${f1_v}`;
            ans[0].innerText = `बहुलक = ${ans_bahulk}`;
            answer_txt.innerHTML = `बहुलक = ${(ans_bahulk).toFixed(2)}`;
            btn.disabled = true;
            add.disabled = true;
            sub.disabled = true;
            reload_btn.style.display = "block";
        }
    }
    
    main_cal();

});