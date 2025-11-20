let data = {
    persona: {}, familiares: [], condiciones: [], internamientos: []
};

function goTo(n){
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById('page'+n).classList.add('active');
    if(n===5) mostrarResumen();
}

/* ------------------- PÁGINA 1 ------------------- */
function savePage1(){
    err1.textContent = "";

    if(!nombre.value || !apellido.value || !edad.value){
        err1.textContent = "⚠️ Completa todos los datos personales.";
        alert("Debes completar todos los datos personales.");
        return;
    }

    data.persona = {
        nombre: nombre.value,
        apellido: apellido.value,
        edad: edad.value
    };

    goTo(2);
}

/* ------------------- FAMILIARES ------------------- */
let editFamIndex = null;

function editFamiliar(i){
    const f = data.familiares[i];
    fam_nombre.value = f.nombre;
    fam_parentesco.value = f.parentesco;
    fam_edad.value = f.edad;
    editFamIndex = i;
}

function addFamiliar(){
    if(!fam_nombre.value || !fam_parentesco.value || !fam_edad.value){
        err2.textContent = "⚠️ Todos los campos son obligatorios para agregar un familiar.";
        return;
    }

    if(editFamIndex !== null){
        data.familiares[editFamIndex] = {
            nombre: fam_nombre.value,
            parentesco: fam_parentesco.value,
            edad: fam_edad.value
        };
        editFamIndex = null;
    } else {
        data.familiares.push({
            nombre:fam_nombre.value,
            parentesco:fam_parentesco.value,
            edad:fam_edad.value
        });
    }

    fam_nombre.value=""; fam_parentesco.value=""; fam_edad.value="";
    err2.textContent = "";
    renderFamilia();
}

function renderFamilia(){
    listaFamilia.innerHTML="";
    data.familiares.forEach((f,i)=>{
        listaFamilia.innerHTML += `
            <div class='item-box'>
                ${f.nombre} / ${f.parentesco} / ${f.edad}
                <div>
                    <button class='add' onclick='editFamiliar(${i})'>Editar</button>
                    <button class='delete-btn' onclick='delFamiliar(${i})'>X</button>
                </div>
            </div>`;
    });
}

function delFamiliar(i){
    data.familiares.splice(i,1);
    renderFamilia();
}

function validarFamilia(){
    err2.textContent = "";
    if(data.familiares.length === 0){
        err2.textContent = "⚠️ Debes agregar al menos 1 familiar.";
        return;
    }
    goTo(3);
}

/* ------------------- CONDICIONES ------------------- */
let editCondIndex = null;

function editCond(i){
    const c = data.condiciones[i];
    cond_enf.value = c.enfermedad;
    cond_tiempo.value = c.tiempo;
    editCondIndex = i;
}

function addCondicion(){
    if(!cond_enf.value || !cond_tiempo.value){
        err3.textContent = "⚠️ Todos los campos son obligatorios.";
        return;
    }

    if(editCondIndex !== null){
        data.condiciones[editCondIndex] = {
            enfermedad: cond_enf.value,
            tiempo: cond_tiempo.value
        };
        editCondIndex = null;
    } else {
        data.condiciones.push({
            enfermedad: cond_enf.value,
            tiempo: cond_tiempo.value
        });
    }

    cond_enf.value=""; cond_tiempo.value="";
    err3.textContent = "";
    renderCond();
}

function renderCond(){
    listaCondiciones.innerHTML="";
    data.condiciones.forEach((c,i)=>{
        listaCondiciones.innerHTML += `
            <div class='item-box'>
                ${c.enfermedad} / ${c.tiempo}
                <div>
                    <button class='add' onclick='editCond(${i})'>Editar</button>
                    <button class='delete-btn' onclick='delCond(${i})'>X</button>
                </div>
            </div>`;
    });
}

function delCond(i){
    data.condiciones.splice(i,1);
    renderCond();
}

function validarCondiciones(){
    err3.textContent="";
    if(data.condiciones.length===0){
        err3.textContent = "⚠️ Debes agregar al menos 1 condición preexistente.";
        return;
    }
    goTo(4);
}

/* ------------------- INTERNAMIENTOS ------------------- */
let editIntIndex = null;

function editInt(i){
    const t = data.internamientos[i];
    int_fecha.value = t.fecha;
    int_centro.value = t.centro;
    int_diag.value = t.diagnostico;
    editIntIndex = i;
}

function addInternamiento(){
    if(!int_fecha.value || !int_centro.value || !int_diag.value){
        err4.textContent = "⚠️ Todos los campos son obligatorios.";
        return;
    }

    if(editIntIndex !== null){
        data.internamientos[editIntIndex] = {
            fecha: int_fecha.value,
            centro: int_centro.value,
            diagnostico: int_diag.value
        };
        editIntIndex = null;
    } else {
        data.internamientos.push({
            fecha:int_fecha.value,
            centro:int_centro.value,
            diagnostico:int_diag.value
        });
    }

    int_fecha.value=""; int_centro.value=""; int_diag.value="";
    err4.textContent = "";
    renderInt();
}

function renderInt(){
    listaInternamientos.innerHTML="";
    data.internamientos.forEach((t,i)=>{
        listaInternamientos.innerHTML += `
            <div class='item-box'>
                ${t.fecha} / ${t.centro} / ${t.diagnostico}
                <div>
                    <button class='add' onclick='editInt(${i})'>Editar</button>
                    <button class='delete-btn' onclick='delInt(${i})'>X</button>
                </div>
            </div>`;
    });
}

function delInt(i){
    data.internamientos.splice(i,1);
    renderInt();
}

function validarInternamientos(){
    err4.textContent="";
    if(data.internamientos.length===0){
        err4.textContent = "⚠️ Debes registrar al menos 1 internamiento.";
        return;
    }
    goTo(5);
}

/* ------------------- RESUMEN ------------------- */
function mostrarResumen(){
    let html = "";

    html += `<h3 style='color:#58a6ff;'>Datos Personales</h3>`;
    html += `<p><strong>Nombre:</strong> ${data.persona.nombre}</p>`;
    html += `<p><strong>Apellido:</strong> ${data.persona.apellido}</p>`;
    html += `<p><strong>Edad:</strong> ${data.persona.edad}</p>`;

    html += `<h3 style='color:#58a6ff; margin-top:15px;'>Familiares</h3>`;
    data.familiares.forEach(f=>{
        html += `<div class='item-box'>${f.nombre} / ${f.parentesco} / ${f.edad}</div>`;
    });

    html += `<h3 style='color:#58a6ff; margin-top:15px;'>Condiciones Preexistentes</h3>`;
    data.condiciones.forEach(c=>{
        html += `<div class='item-box'>${c.enfermedad} / ${c.tiempo}</div>`;
    });

    html += `<h3 style='color:#58a6ff; margin-top:15px;'>Internamientos</h3>`;
    data.internamientos.forEach(t=>{
        html += `<div class='item-box'>${t.fecha} / ${t.centro} / ${t.diagnostico}</div>`;
    });

    output.innerHTML = html;
}
