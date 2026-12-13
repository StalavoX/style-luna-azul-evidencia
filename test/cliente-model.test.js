const test = require('node:test');
const assert = require('node:assert/strict');
const Cliente = require('../models/Cliente');

test('valida un cliente completo', () => {
    const cliente = new Cliente({
        nombre: 'Julio César Porras',
        correo: 'julio.porras@email.com',
        telefono: '3112223344',
        estado: true
    });

    const error = cliente.validateSync();
    assert.equal(error, undefined);
});

test('rechaza campos obligatorios ausentes en Cliente', () => {
    const cliente = new Cliente({});
    const error = cliente.validateSync();

    assert.equal(error.errors.nombre.kind, 'required');
    assert.equal(error.errors.correo.kind, 'required');
    assert.equal(error.errors.telefono.kind, 'required');
});

test('rechaza correo y teléfono con formatos inválidos', () => {
    const cliente = new Cliente({
        nombre: 'Laura Gómez',
        correo: 'correo-invalido',
        telefono: 'abc123'
    });

    const error = cliente.validateSync();

    assert.equal(error.errors.correo.kind, 'regexp');
    assert.equal(error.errors.telefono.kind, 'regexp');
});
