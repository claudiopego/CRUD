let listrabajos = [];

listrabajos.push(new Trabajo(24565, "514 Tres Olivar, O'Higgins", "Juan Silva", "+56977727773", "2026-05-06", "Instalación", "Olivar", "Terminado", 5, 149990));
listrabajos.push(new Trabajo(24566, "1227 Llampo de Oro", "Maximiliano roman", "+56977870416", "2026-04-10", "Mantención", "Chancon", "Terminado", 12, 99990));

const registrarTrabajo = () => {
    let cod = document.getElementById("txtcod").value;
    let dir = document.getElementById("txtdir").value;
    let cli = document.getElementById("txtcli").value;
    let tel = document.getElementById("txttel").value;
    let fec = document.getElementById("txtfec").value;
    let ser = document.getElementById("cboSer").value;
    let com = document.getElementById("cboCom").value;
    let mts = document.getElementById("txtmts").value;
    let pre = document.getElementById("txtpre").value;

    let est = "";
    if (document.getElementById("op1").checked) est = "Nuevo";
    else if (document.getElementById("op2").checked) est = "Terminado";
    else if (document.getElementById("op3").checked) est = "Pendiente";

    if (!cod || !dir || !cli || !tel || !fec || !ser || !com || !mts || !pre) {
        alert("Error: Todos los campos son obligatorios.");
        return;
    }

    if (listrabajos.find(t => t.codigo == cod)) {
        alert("Error: El ID de pedido ya existe.");
        return;
    }

    let nuevo = new Trabajo(Number(cod), dir, cli, tel, fec, ser, com, est, Number(mts), Number(pre));
    listrabajos.push(nuevo);

    mostrarMensajeBootstrap("Servicio registrado con éxito", "success");
    listarTrabajos();
    limpiarFormulario();
}

const consultarTrabajo = () => {
    let cod = document.getElementById("txtcod").value;
    if (!cod) { alert("Ingrese un ID para buscar."); return; }

    let t = listrabajos.find(item => item.codigo == cod);
    if (t) {
        document.getElementById("txtdir").value = t.direccion;
        document.getElementById("txtcli").value = t.cliente;
        document.getElementById("txttel").value = t.telefono;
        document.getElementById("txtfec").value = t.fecha;
        document.getElementById("cboSer").value = t.servicio;
        document.getElementById("cboCom").value = t.comuna;
        document.getElementById("txtmts").value = t.metros;
        document.getElementById("txtpre").value = t.precio;
        
        if(t.estado === "Nuevo") document.getElementById("op1").checked = true;
        if(t.estado === "Terminado") document.getElementById("op2").checked = true;
        if(t.estado === "Pendiente") document.getElementById("op3").checked = true;

        mostrarMensajeBootstrap("Registro encontrado", "primary");
    } else {
        alert("ID no encontrado.");
    }
}

const eliminarTrabajo = () => {
    let cod = document.getElementById("txtcod").value;
    let index = listrabajos.findIndex(t => t.codigo == cod);
    if (index !== -1) {
        listrabajos.splice(index, 1);
        mostrarMensajeBootstrap("Registro eliminado", "danger");
        listarTrabajos();
        limpiarFormulario();
    } else {
        alert("ID no existe.");
    }
}

const inyectarTabla = (lista, idTabla, idEst) => {
    let filas = "";
    let suma = 0;
    lista.forEach(t => {
        suma += Number(t.precio);
        filas += `<tr class="text-center">
            <td>${t.codigo}</td><td>${t.direccion}</td><td>${t.cliente}</td><td>${t.telefono}</td>
            <td>${t.fecha}</td><td>${t.servicio}</td><td>${t.comuna}</td><td>${t.estado}</td>
            <td>${t.metros}</td><td>$${t.precio}</td>
        </tr>`;
    });
    document.getElementById(idTabla).innerHTML = filas;

    let cant = lista.length;
    let prom = cant > 0 ? suma / cant : 0;
    document.getElementById(idEst).innerHTML = `Registros: ${cant} | Suma: $${suma} | Promedio: $${prom.toFixed(0)}`;
}

const listarTrabajos = () => inyectarTabla(listrabajos, "tabladedatos", "est_generales");

const filtrarPorSeleccion = () => {
    let sel = document.getElementById("cboFiltroCom").value;
    let filtrados = listrabajos.filter(t => t.comuna === sel);
    inyectarTabla(filtrados, "tablaFiltradaCombo", "est_filtradas_combo");
}

const filtrarPorOpcion = () => {
    let op = "";
    if (document.getElementById("fop1").checked) op = "Nuevo";
    else if (document.getElementById("fop2").checked) op = "Terminado";
    else if (document.getElementById("fop3").checked) op = "Pendiente";
    
    let filtrados = listrabajos.filter(t => t.estado === op);
    inyectarTabla(filtrados, "tablaFiltradaOpcion", "est_filtradas_opcion");
}

const mostrarMensajeBootstrap = (msg, tipo) => {
    document.getElementById("mensajes").innerHTML = `
        <div class="alert alert-${tipo} alert-dismissible fade show mt-2">
            ${msg}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
}

const limpiarFormulario = () => {
    document.getElementById("txtcod").value = "";
    document.getElementById("txtdir").value = "";
    document.getElementById("txtcli").value = "";
    document.getElementById("txttel").value = "";
    document.getElementById("txtfec").value = "";
    document.getElementById("cboSer").value = "";
    document.getElementById("cboCom").value = "";
    document.getElementById("txtmts").value = "";
    document.getElementById("txtpre").value = "";
    document.getElementById("op1").checked = true;
}