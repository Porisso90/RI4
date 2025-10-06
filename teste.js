import { Empresa, Cliente, Telefone, Endereco } from './empresa.js';

// 1. Crie uma empresa.
const enderecoEmpresa = new Endereco('SP', 'São Paulo', 'Av. Faria Lima', 1500);
const empresa = new Empresa('ABC LTDA', 'Mercado Online', '12.345.678/0001-99', enderecoEmpresa);
empresa.telefones.add(new Telefone('11', '3333-4444'));
empresa.telefones.add(new Telefone('11', '3333-5555'));

// 2. Crie cinco clientes com seus dados.
const clientesParaAdicionar = [
    { nome: 'João', cpf: '111.111.111-11', end: new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', 987), tels: [new Telefone('12', '99999999'), new Telefone('12', '99999999')] },
    { nome: 'Gabriel', cpf: '222.222.222-22', end: new Endereco('SP', 'São José dos Campos', 'Av Andrômeda', 412), tels: [new Telefone('12', '88888888'), new Telefone('12', '88888888')] },
    { nome: 'Barbara', cpf: '333.333.333-33', end: new Endereco('SP', 'São José dos Campos', 'Av São João', 789), tels: [new Telefone('12', '77777777'), new Telefone('12', '77777777')] },
    { nome: 'Márcia', cpf: '444.444.444-44', end: new Endereco('SP', 'São José dos Campos', 'Av Andromeda', 452), tels: [new Telefone('12', '66666666'), new Telefone('12', '66666666')] },
    { nome: 'Carlos', cpf: '555.555.555-55', end: new Endereco('SP', 'Jacareí', 'Rua Principal', 100), tels: [new Telefone('12', '55555555'), new Telefone('12', '55555554')] }
];

// 3. Adicione os clientes à empresa.
clientesParaAdicionar.forEach(c => {
    const novoCliente = new Cliente(c.nome, c.cpf, c.end);
    c.tels.forEach(tel => novoCliente.telefones.add(tel));
    empresa.clientes.add(novoCliente);
});

console.log(empresa.detalhe());