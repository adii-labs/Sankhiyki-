// let solve_btn = document.getElementById('get_ans_btn');
let answer_txt = document.getElementById('get_ans_text');
let chart = document.getElementById('chart');
let input_count_1 = 0;

btn.addEventListener('click', function() {
    let fi_values_sess = sessionStorage.getItem("fi_value_Array_1");
    let fi_values_Array = fi_values_sess.split(",");
    let antral_values_sess = sessionStorage.getItem("antral_value_Array_1");
    let antral_values_Array_2 = antral_values_sess.split(",");
    let E_fi = 0;
    let l;
    let h;
    let madhyika;
    let cf = [];
    let tamp_cf = 0;
    let max_fi_index = 0;
    let max_fi = fi_values_Array[0];
    let h_v = document.getElementById("h");
    let l_v = document.getElementById("l");
    let h_v_2 = document.getElementsByClassName("h_2");
    let l_v_2 = document.getElementsByClassName("l_2");
    let ans = document.getElementsByClassName("ans");
    let n  = document.getElementById('n');
    let N  = document.getElementById('N');
    let fi  = document.getElementById('fi');
    let cf_v  = document.getElementById('cf');
    let cf_v_2  = document.getElementById('cf_2');
    let denominator = document.getElementsByClassName('denominator');
    let numerator = document.getElementsByClassName('numerator');
    let middle_v = document.getElementsByClassName('middle_v');

    fi_values_Array.forEach(function(value){
        E_fi = E_fi + parseFloat(value);
    });
    
    for (let fi = 1; fi < fi_values_Array.length; fi++) {
        if (parseFloat(fi_values_Array[fi]) > max_fi) {
            max_fi = fi_values_Array[fi];
            max_fi_index = fi;
        }     
    }
    function l_h_val() {
        max_antral = antral_values_Array_2[max_fi_index].split("-");
        l = parseFloat(max_antral[0]);
        h = parseFloat(max_antral[1]) - l;
    } l_h_val();

    for (let i_cf = 0; i_cf < fi_values_Array.length; i_cf++) {
        tamp_cf = tamp_cf + parseFloat(fi_values_Array[i_cf]);
        cf.push(tamp_cf);  
    }




    function main_cal() {
        if (max_fi_index == 0) {
            madhyika = l+ ((E_fi/2) / parseFloat(max_fi)) * h;      
        }
        else {
            madhyika = l+ ((((E_fi/2) - cf[max_fi_index-1])) / parseFloat(max_fi)) * h;      
        }
    }
    main_cal();
    
    
    function write_1() {
        function short() {
            for (let i = 0; i < 5; i++) {
                l_v_2[i].innerText = `${l} + `;   
            }
            for (let i = 0; i < 4; i++) {
                h_v_2[i].innerText = ` × ${h}`; 
            }
            n.innerText = E_fi;
            denominator[0].innerText = max_fi;
            denominator[1].innerText = max_fi;
            denominator[2].innerText = max_fi;
            text_ans_main.style.display = "flex";
            l_v.innerText = `l = ${l}`;
            h_v.innerText = `h = ${h}`;
            fi.innerText = `fi = ${max_fi}`;
            N.innerText = `N = ${E_fi}`;
            ans[0].innerText = `माध्यिका = ${madhyika}`;
            answer_txt.innerHTML = `माध्यिका = ${(madhyika).toFixed(2)}`;
            btn.disabled = true;
            add.disabled = true;
            sub.disabled = true;
            reload_btn.style.display = "block";
            
        }
        
        if (max_fi_index == 0) {  
            short();
            cf_v.innerText = `cf = 0`;
            cf_v_2.innerText = ` - 0`
            numerator[0].innerText = `${(E_fi)/2} - 0`
            numerator[1].innerText = (E_fi/2);
            middle_v[0].innerText =  `( ${((E_fi/2) / parseFloat(max_fi))} )`;         
            middle_v[1].innerText =  `( ${((E_fi/2) / parseFloat(max_fi)) * h} )`;
        }
        else {
            short();
            cf_v.innerText = `cf = ${cf[max_fi_index-1]}`;
            cf_v_2.innerText = ` - ${cf[max_fi_index-1]}`
            numerator[0].innerText = `${(E_fi)/2} - ${cf[max_fi_index-1]}`
            numerator[1].innerText = (((E_fi/2) - cf[max_fi_index-1]));
            middle_v[0].innerText =  `( ${((((E_fi/2) - cf[max_fi_index-1])) / parseFloat(max_fi))} )`;         
            middle_v[1].innerText =  `( ${((((E_fi/2) - cf[max_fi_index-1])) / parseFloat(max_fi)) * h} )`;
        }
        
    }

    for (let i = 0; i < fi_values_Array.length; i++) {
        function write() {
            input_count_1++;
            
            function creat(){
                let sarni_div_creat = document.createElement('DIV');
                let sankhya_sarni_creat = document.createElement('DIV');
                let fi_sarni_creat = document.createElement('DIV');
                let cf_sarni_creat = document.createElement('DIV');
                sarni_div_creat.id = `sarni_box_${input_count_1}`;
                sarni_div_creat.className = "sarni_box";
                sankhya_sarni_creat.id = `sankhya_sarni_${input_count_1}`;
                sankhya_sarni_creat.className = "sankhya_sarni";
                fi_sarni_creat.id = `fi_sarni_${input_count_1}`;
                fi_sarni_creat.className = "mini_sarni";
                cf_sarni_creat.id = `cf_sarni_${input_count_1}`;
                cf_sarni_creat.className = "mini_sarni";
                chart.appendChild(sarni_div_creat);
    
                let sarni_box =  document.getElementById(`sarni_box_${input_count_1}`);
                sarni_box.appendChild(sankhya_sarni_creat);
                sarni_box.appendChild(fi_sarni_creat);    
                sarni_box.appendChild(cf_sarni_creat);    
            }
            creat();
            
            let sankhya_sarni = document.getElementById(`sankhya_sarni_${input_count_1}`);
            let fi_sarni = document.getElementById(`fi_sarni_${input_count_1}`);
            let cf_sarni = document.getElementById(`cf_sarni_${input_count_1}`);
            sankhya_sarni.innerText = antral_values_Array[i];
            fi_sarni.innerText = fi_values_Array[i];
            cf_sarni.innerText = cf[i];

        }
        
        if (isNaN(madhyika)) {
            alert(`"All fields are mandatory. Please check your inputs."`);
            return;
        }
        else{
            write();
        }
    }
    if (isNaN(madhyika)) {
        alert(`"All fields are mandatory. Please check your inputs."`);
        return;
    }
    else{
        write_1();
    }
})