// solver page scripting start
let back = document.getElementById('back');
let relode_btns = document.querySelectorAll('.relode');
let reload_btn = document.getElementById('relode_1');
let show_no_input = document.getElementById('show_no_input');
let sub = document.getElementById('sub');
let add = document.getElementById('add');
let left_input = document.getElementById('left_input');
let right_input = document.getElementById('right_input');
let page_name = document.getElementById('page_name');
let btn = document.getElementById('get_ans_btn');
let antral_Element_Array = [];
let antral_values_Array = [];
let fi_Element_Array = [];
let fi_values_Array = [];
let input_count = 0;

back.addEventListener('click', ()=>{
    location.replace("index.html");
})

relode_btns.forEach( btn => {
    btn.addEventListener('click', ()=>{
        location.reload();
    })
});

sub.onclick = () => {
    if (input_count > 2) {
        let remove_antral_input = document.getElementById(`antral-${input_count}`);
        let remove_fi_input = document.getElementById(`fi-${input_count}`);
        remove_antral_input.classList.remove('pop-in');
        remove_fi_input.classList.remove('pop-in');
        remove_antral_input.classList.add('pop-out');
        remove_fi_input.classList.add('pop-out');
        input_count--;
        show_no_input.textContent = input_count;
        setTimeout(function(){
            remove_antral_input.remove();
            remove_fi_input.remove();
            fi_Element_Array.pop();
            antral_Element_Array.pop();
        },300)
        
    }
}

function add_input() {
    if (input_count < 15) {
        input_count++;
        show_no_input.textContent = input_count;
        antral_input = document.createElement('input');
        antral_input.id = `antral-${input_count}`;
        antral_input.className = "input pop-in";
        antral_input.setAttribute("inputmode","numeric");
        if (page_name.innerText == "संख्या") {
            antral_input.type = "number"
        } else if (page_name.innerText == "वर्ग अंतराल") {
            antral_input.type = "text"
        }
        left_input.appendChild(antral_input);
        antral_Element_Array.push(antral_input);

        fi_input = document.createElement('input');
        fi_input.id = `fi-${input_count}`;
        fi_input.className = "input pop-in";
        fi_input.type = "number";
        right_input.appendChild(fi_input);
        fi_Element_Array.push(fi_input);

        if (page_name.innerText == "संख्या") {
            antral_input.placeholder = "10";
            fi_input.placeholder = "2";
        } else if (page_name.innerText == "वर्ग अंतराल") {
            antral_input.placeholder = "10-20";
            fi_input.placeholder = "2";
        }
    }
}

window.onload = () => {
    for (let i = 0; i < 5; i++) {
        add_input();
    }
}
add.onclick = () => add_input();



function get_values() {
    for (let j = 0; j < antral_Element_Array.length; j++) {
        antral_Element = antral_Element_Array[j];
        fi_Element = fi_Element_Array[j];
        antral_values_Array.push(antral_Element.value);
        fi_values_Array.push(fi_Element.value);
    }
    sessionStorage.clear();
    sessionStorage.setItem("fi_value_Array_1", fi_values_Array);
    sessionStorage.setItem("antral_value_Array_1", antral_values_Array);
}

btn.addEventListener('click', function() {
    get_values();
});