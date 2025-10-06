export class Endereco {
    constructor(estado, cidade, rua, numero) {
        this.estado = estado;
        this.cidade = cidade;
        this.rua = rua;
        this.numero = numero;
    }
    // Métodos de formatação
    getEstadoMaiusculo() { return this.estado.toUpperCase(); }
    getEstadoMinusculo() { return this.estado.toLowerCase(); }
    getCidadeMaiusculo() { return this.cidade.toUpperCase(); }
    getCidadeMinusculo() { return this.cidade.toLowerCase(); }
    getRuaMaiusculo() { return this.rua.toUpperCase(); }
    getRuaMinusculo() { return this.rua.toLowerCase(); }
}

export class Telefone {
    constructor(ddd, numero) {
        this.ddd = ddd;
        this.numero = numero;
    }
}

export class Cliente {
    #cpf; // Atributo privado

    constructor(nome, cpf, endereco) {
        this.nome = nome;
        this.#cpf = cpf;
        this.endereco = endereco;
        this.telefones = new Set();
    }
    // Método get para atributo privado
    getCPF() { return this.#cpf; }

    // Métodos de formatação
    getNomeMaiusculo() { return this.nome.toUpperCase(); }
    getNomeMinusculo() { return this.nome.toLowerCase(); }
}

export class Empresa {
    #cnpj; // Atributo privado

    constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
        this.razaoSocial = razaoSocial;
        this.nomeFantasia = nomeFantasia;
        this.#cnpj = cnpj;
        this.endereco = endereco;
        this.clientes = new Set();
        this.telefones = new Set();
    }
    // Método get para atributo privado
    getCNPJ() { return this.#cnpj; }

    // Métodos de formatação
    getRazaoSocialMaiusculo() { return this.razaoSocial.toUpperCase(); }
    getRazaoSocialMinusculo() { return this.razaoSocial.toLowerCase(); }
    getNomeFantasiaMaiusculo() { return this.nomeFantasia.toUpperCase(); }
    getNomeFantasiaMinusculo() { return this.nomeFantasia.toLowerCase(); }

    detalhe() {
        let descricao = `Razão Social: ${this.getRazaoSocialMaiusculo()}\n`;
        descricao += `Nome fantasia: ${this.nomeFantasia}\n\n`;
        descricao += `--- Clientes ---\n`;

        this.clientes.forEach(cliente => {
            descricao += `Nome: ${cliente.nome}\n`;
            const end = cliente.endereco;
            descricao += `Estado: ${end.estado} cidade: ${end.cidade} rua: ${end.rua} numero: ${end.numero}\n`;
            
            const telefonesArray = [...cliente.telefones];
            telefonesArray.forEach(tel => {
                descricao += `ddd: ${tel.ddd} numero: ${tel.numero}\n`;
            });
            descricao += `\n`;
        });
        return descricao.trim();
    }
}