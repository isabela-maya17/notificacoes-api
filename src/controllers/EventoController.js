const EventoModel = require("../models/EventoModel");

function index(req, res) {
const eventos = EventoModel.listarTodos();
res.json(eventos);
}

function show(req, res) {
const id = parseInt(req.params.id);
const evento = EventoModel.buscarPorId(id);

if (!evento) {
return res.status(404).json({ erro: "Evento não encontrado" });
}

res.json(evento);
}

function store(req, res) {
const { nome, descricao, data, local, capacidade } = req.body;


if (!nome || nome.trim() === "") {
return res.status(400).json({
erro: "O nome do evento é obrigatório"
});
}


if (!data) {
return res.status(400).json({
erro: "A data é obrigatória"
});
}


if (capacidade !== undefined && capacidade <= 0) {
return res.status(400).json({
erro: "A capacidade deve ser um número positivo"
});
}

const novoEvento = EventoModel.criar({
nome,
descricao,
data,
local,
capacidade,
});

res.status(201).json(novoEvento);
}

function update(req, res) {
const id = parseInt(req.params.id);
const eventoAtualizado = EventoModel.atualizar(id, req.body);

if (!eventoAtualizado) {
return res.status(404).json({ erro: "Evento não encontrado" });
}

res.json(eventoAtualizado);
}

function destroy(req, res) {
const id = parseInt(req.params.id);
const deletado = EventoModel.deletar(id);

if (!deletado) {
return res.status(404).json({ erro: "Evento não encontrado" });
}

res.status(204).send();
}

module.exports = {
index,
show,
store,
update,
destroy,
};