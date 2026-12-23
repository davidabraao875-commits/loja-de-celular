var produtos = [
  { nome: "Samsung Galaxy S25", marca: "android", preco: 4499, img: "samsumg s25.jpg" },
  { nome: "Samsung Galaxy A56", marca: "android", preco: 2099, img: "galaxy a56.jpg" },
  { nome: "Motorola Moto G86", marca: "android", preco: 1699, img: "moto g86.jpg" },
  { nome: "iPhone 17 Pro", marca: "apple", preco: 10499, img: "iphone 17 pro.jpg" },
  { nome: "iPhone 17", marca: "apple", preco: 7499, img: "iphone 17.jpg" },
  { nome: "iPhone 16e", marca: "apple", preco: 4299, img: "iphone 16e.jpg" }
];

// Mostra os produtos na tela
function mostrarProdutos() {
  var busca = document.getElementById("busca").value.toLowerCase();
  var ordem = document.getElementById("ordem").value;
  var listaAndroid = document.getElementById("lista-android");
  var listaApple = document.getElementById("lista-apple");

  // copia a lista para ordenar sem mudar a original
  var lista = produtos.slice();

  if (ordem == "menor") {
    lista.sort(function (a, b) { return a.preco - b.preco; });
  }
  if (ordem == "maior") {
    lista.sort(function (a, b) { return b.preco - a.preco; });
  }

  listaAndroid.innerHTML = "";
  listaApple.innerHTML = "";

  for (var i = 0; i < lista.length; i++) {
    var p = lista[i];

    if (p.nome.toLowerCase().includes(busca)) {
      var card = "<article>" +
        "<img src='assets/images/" + p.img + "' alt='" + p.nome + "'>" +
        "<h3>" + p.nome + "</h3>" +
        "<p>R$ " + p.preco + ",00</p>" +
        "<button type='button' onclick=\"escolher('" + p.nome + "')\">Quero este</button>" +
        "</article>";

      if (p.marca == "android") {
        listaAndroid.innerHTML += card;
      } else {
        listaApple.innerHTML += card;
      }
    }
  }
}

// Guarda o celular escolhido
function escolher(nome) {
  document.getElementById("escolhido").innerHTML = "Escolhido: " + nome;
  location.href = "#cadastro";
}

// Busca o endereço na API ViaCEP
function buscarCep() {
  var cep = document.getElementById("cep").value.replace("-", "");
  var mensagem = document.getElementById("mensagem");

  if (cep.length != 8) {
    mensagem.innerHTML = "CEP precisa ter 8 números.";
    return;
  }

  fetch("https://viacep.com.br/ws/" + cep + "/json/")
    .then(function (resposta) {
      return resposta.json();
    })
    .then(function (dados) {
      if (dados.erro) {
        mensagem.innerHTML = "CEP não encontrado.";
      } else {
        document.getElementById("rua").value = dados.logradouro;
        document.getElementById("bairro").value = dados.bairro;
        document.getElementById("cidade").value = dados.localidade;
        document.getElementById("uf").value = dados.uf;
        mensagem.innerHTML = "Endereço preenchido.";
      }
    })
    .catch(function () {
      mensagem.innerHTML = "Erro ao buscar o CEP.";
    });
}

// Valida o cadastro
function cadastrar(evento) {
  evento.preventDefault();

  var nome = document.getElementById("nome").value;
  var cpf = document.getElementById("cpf").value.replace(/\./g, "").replace("-", "");
  var numero = document.getElementById("numero").value;
  var rua = document.getElementById("rua").value;
  var mensagem = document.getElementById("mensagem");

  if (nome == "" || rua == "" || numero == "") {
    mensagem.innerHTML = "Preencha todos os campos.";
  } else if (cpf.length != 11 || isNaN(cpf)) {
    mensagem.innerHTML = "CPF precisa ter 11 números.";
  } else {
    mensagem.innerHTML = "Cadastro feito, " + nome + "!";
    document.getElementById("form-cadastro").reset();
  }
}

document.getElementById("busca").addEventListener("input", mostrarProdutos);
document.getElementById("ordem").addEventListener("change", mostrarProdutos);
document.getElementById("cep").addEventListener("blur", buscarCep);
document.getElementById("form-cadastro").addEventListener("submit", cadastrar);

mostrarProdutos();
