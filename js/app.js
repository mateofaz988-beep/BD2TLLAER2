// --- FUNCIONES COMUNES ---
async function fetchData(url, listElementId, renderCallback) {
    try {
        const res = await fetch(url);
        const data = await res.json();
        const div = document.getElementById(listElementId);
        div.innerHTML = data.map(renderCallback).join('');
    } catch (err) { console.error(`Error en ${url}`, err); }
}

async function postData(e, url, datos, formId, reloadFunc) {
    e.preventDefault();
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });
    if(res.ok) {
        alert("¡Registro guardado!");
        document.getElementById(formId).reset();
        reloadFunc();
    } else {
        alert("Error al guardar. Verifica que el ID no esté repetido.");
    }
}

// --- 1. CLIENTES ---
const renderCliente = c => `<div class="item"><strong>ID: ${c._id}</strong> - ${c.nombre} (📞 ${c.telefono})</div>`;
const cargarClientes = () => fetchData('/api/clientes', 'listaClientes', renderCliente);

document.getElementById('formCliente')?.addEventListener('submit', (e) => {
    const datos = { id: document.getElementById('cli_id').value, nombre: document.getElementById('cli_nombre').value, telefono: document.getElementById('cli_telefono').value, email: document.getElementById('cli_email').value };
    postData(e, '/api/clientes', datos, 'formCliente', cargarClientes);
});

// --- 2. VEHÍCULOS ---
const renderVehiculo = v => `<div class="item"><strong>ID: ${v._id}</strong> - Placa: ${v.placa} (${v.marca}) | Dueño: ${v.cliente_id}</div>`;
const cargarVehiculos = () => fetchData('/api/vehiculos', 'listaVehiculos', renderVehiculo);

document.getElementById('formVehiculo')?.addEventListener('submit', (e) => {
    const datos = { id: document.getElementById('veh_id').value, placa: document.getElementById('veh_placa').value, marca: document.getElementById('veh_marca').value, cliente_id: document.getElementById('veh_cliente_id').value };
    postData(e, '/api/vehiculos', datos, 'formVehiculo', cargarVehiculos);
});

// --- 3. SERVICIOS ---
const renderServicio = s => `<div class="item"><strong>ID: ${s._id}</strong> - ${s.descripcion} | Precio: $${s.precio}</div>`;
const cargarServicios = () => fetchData('/api/servicios', 'listaServicios', renderServicio);

document.getElementById('formServicio')?.addEventListener('submit', (e) => {
    const datos = { id: document.getElementById('ser_id').value, descripcion: document.getElementById('ser_desc').value, precio: document.getElementById('ser_precio').value };
    postData(e, '/api/servicios', datos, 'formServicio', cargarServicios);
});

// --- 4. ÓRDENES ---
const renderOrden = o => `<div class="item"><strong>Orden: ${o._id}</strong> - Vehículo: ${o.vehiculo_id} | Total: $${o.total} | Estado: ${o.estado}</div>`;
const cargarOrdenes = () => fetchData('/api/ordenes', 'listaOrdenes', renderOrden);

document.getElementById('formOrden')?.addEventListener('submit', (e) => {
    const datos = { id: document.getElementById('ord_id').value, vehiculo_id: document.getElementById('ord_veh').value, fecha: document.getElementById('ord_fecha').value, total: document.getElementById('ord_total').value, estado: document.getElementById('ord_est').value };
    postData(e, '/api/ordenes', datos, 'formOrden', cargarOrdenes);
});

// INICIAR TODO
cargarClientes();
cargarVehiculos();
cargarServicios();
cargarOrdenes();