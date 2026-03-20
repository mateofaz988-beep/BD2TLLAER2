// --- GESTIÓN DE CLIENTES ---

// 1. Listar Clientes (READ)
async function listarClientes() {
    try {
        const res = await fetch('/api/clientes');
        const clientes = await res.json();
        const div = document.getElementById('listaClientes');
        div.innerHTML = '';

        clientes.forEach(c => {
            div.innerHTML += `
                <div class="item">
                    <strong>ID: ${c._id}</strong> - ${c.nombre}<br>
                    📞 ${c.telefono} | ✉️ ${c.email}
                </div>`;
        });
    } catch (err) { console.error("Error al listar clientes", err); }
}

// 2. Guardar Cliente (CREATE)
document.getElementById('formCliente')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        id: document.getElementById('cli_id').value,
        nombre: document.getElementById('cli_nombre').value,
        telefono: document.getElementById('cli_telefono').value,
        email: document.getElementById('cli_email').value
    };

    const res = await fetch('/api/clientes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });

    if(res.ok) {
        alert("¡Cliente guardado en MongoDB!");
        document.getElementById('formCliente').reset();
        listarClientes();
    }
});

// --- GESTIÓN DE VEHÍCULOS ---

// 3. Listar Vehículos (READ)
async function listarVehiculos() {
    try {
        const res = await fetch('/api/vehiculos');
        const vehiculos = await res.json();
        const div = document.getElementById('listaVehiculos');
        div.innerHTML = '';

        vehiculos.forEach(v => {
            div.innerHTML += `
                <div class="item">
                    <strong>Placa: ${v.placa}</strong> (${v.marca})<br>
                    👤 Dueño ID: ${v.cliente_id}
                </div>`;
        });
    } catch (err) { console.error("Error al listar vehículos", err); }
}

// 4. Registrar Vehículo (CREATE)
document.getElementById('formVehiculo')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datos = {
        id: document.getElementById('veh_id').value,
        placa: document.getElementById('veh_placa').value,
        marca: document.getElementById('veh_marca').value,
        cliente_id: document.getElementById('veh_cliente_id').value
    };

    const res = await fetch('/api/vehiculos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
    });

    if(res.ok) {
        alert("¡Vehículo registrado!");
        document.getElementById('formVehiculo').reset();
        listarVehiculos();
    }
});

// Cargar datos al abrir la página
listarClientes();
listarVehiculos();