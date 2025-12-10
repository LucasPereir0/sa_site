const Produto = require('../models/Produto');

const bikes = [
    {
        nome: 'Bicicleta Mountain Bike Trek',
        descricao: 'Bicicleta resistente para trilhas e terrenos acidentados',
        modelo: 'Trek X-Caliber 9',
        preco: 2999.99,
        estoque: 15,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Speed Caloi',
        descricao: 'Bicicleta urbana para uso diário',
        modelo: 'Caloi Elite Carbon',
        preco: 1899.99,
        estoque: 20,
        imagem_url: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Elétrica Specialized',
        descricao: 'Bicicleta elétrica para deslocamentos urbanos',
        modelo: 'Specialized Turbo Vado',
        preco: 8999.99,
        estoque: 5,
        imagem_url: 'https://images.pexels.com/photos/4202295/pexels-photo-4202295.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Infantil Monark',
        descricao: 'Bicicleta segura para crianças aprenderem a pedalar',
        modelo: 'Monark Kids',
        preco: 599.99,
        estoque: 25,
        imagem_url: 'https://images.pexels.com/photos/227612/pexels-photo-227612.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Fixa Cannondale',
        descricao: 'Bicicleta fixa para exercícios e lazer',
        modelo: 'Cannondale Quick',
        preco: 1499.99,
        estoque: 8,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Dobrável Dahon',
        descricao: 'Bicicleta dobrável para transporte público',
        modelo: 'Dahon Mu P8',
        preco: 2499.99,
        estoque: 12,
        imagem_url: 'https://images.pexels.com/photos/1354412/pexels-photo-1354412.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta BMX Haro',
        descricao: 'Bicicleta para manobras e pistas de skate',
        modelo: 'Haro F3',
        preco: 1299.99,
        estoque: 6,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Gravel Giant',
        descricao: 'Bicicleta versátil para estradas e trilhas leves',
        modelo: 'Giant Revolt Advanced',
        preco: 3999.99,
        estoque: 7,
        imagem_url: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Retrô Bianchi',
        descricao: 'Bicicleta clássica com design vintage',
        modelo: 'Bianchi Pista',
        preco: 2199.99,
        estoque: 10,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Elétrica Rad Power',
        descricao: 'Bicicleta elétrica potente para longas distâncias',
        modelo: 'Rad Power Bikes RadCity',
        preco: 6999.99,
        estoque: 4,
        imagem_url: 'https://images.pexels.com/photos/4202295/pexels-photo-4202295.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Infantil Caloi',
        descricao: 'Bicicleta infantil com rodinhas removíveis',
        modelo: 'Caloi Kids',
        preco: 449.99,
        estoque: 30,
        imagem_url: 'https://images.pexels.com/photos/861292/pexels-photo-861292.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Mountain Bike Santa Cruz',
        descricao: 'Bicicleta premium para mountain bike',
        modelo: 'Santa Cruz Hightower',
        preco: 5999.99,
        estoque: 3,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Urbana Scott',
        descricao: 'Bicicleta confortável para cidade',
        modelo: 'Scott Sub Cross',
        preco: 1699.99,
        estoque: 18,
        imagem_url: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Elétrica Aventon',
        descricao: 'Bicicleta elétrica compacta e leve',
        modelo: 'Aventon Level',
        preco: 4999.99,
        estoque: 6,
        imagem_url: 'https://images.pexels.com/photos/4202295/pexels-photo-4202295.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta BMX GT',
        descricao: 'Bicicleta para freestyle e competições',
        modelo: 'GT Performer',
        preco: 1099.99,
        estoque: 9,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Gravel Cervélo',
        descricao: 'Bicicleta de alta performance para gravel',
        modelo: 'Cervélo Aspero',
        preco: 4999.99,
        estoque: 5,
        imagem_url: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Fixa Pinarello',
        descricao: 'Bicicleta fixa premium para ciclismo urbano',
        modelo: 'Pinarello FP',
        preco: 1999.99,
        estoque: 11,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Dobrável Brompton',
        descricao: 'Bicicleta dobrável icônica para mobilidade',
        modelo: 'Brompton M6L',
        preco: 3499.99,
        estoque: 8,
        imagem_url: 'https://images.pexels.com/photos/1354412/pexels-photo-1354412.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Mountain Bike Yeti',
        descricao: 'Bicicleta topo de linha para enduro',
        modelo: 'Yeti SB150',
        preco: 7999.99,
        estoque: 2,
        imagem_url: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    },
    {
        nome: 'Bicicleta Urbana Trek',
        descricao: 'Bicicleta híbrida para uso cotidiano',
        modelo: 'Trek Verve',
        preco: 1399.99,
        estoque: 22,
        imagem_url: 'https://images.pexels.com/photos/100582/pexels-photo-100582.jpeg?auto=compress&cs=tinysrgb&w=600',
        ativo: true
    }
];

async function seedBikes() {
    try {
        console.log('Iniciando seed de bicicletas...');

        for (const bike of bikes) {
            await Produto.create(bike);
            console.log(`Bicicleta "${bike.nome}" criada com sucesso!`);
        }

        console.log('Seed de bicicletas concluído com sucesso!');
        console.log(`Total de ${bikes.length} bicicletas adicionadas ao banco de dados.`);

    } catch (error) {
        console.error('Erro ao executar seed de bicicletas:', error);
        throw error; // Re-throw para que o erro seja propagado
    }
}

module.exports = seedBikes;
