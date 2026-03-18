
const descricao = document.getElementById("descricao");
const valor = document.getElementById("valor");
const botao = document.getElementById("adicionar");
const lista = document.getElementById("lista");
const totalSpan = document.getElementById("total");

let total = 0;
let despesas = [];
let grafico;


function formatarReal(numero) {
  return numero.toFixed(2).replace(".", ",");
}


function salvarDados() {
  localStorage.setItem("despesas", JSON.stringify(despesas));
}


function atualizarTotal() {
  totalSpan.innerText = formatarReal(total);
}


function limparCampos() {
  descricao.value = "";
  valor.value = "";
  descricao.focus();
}


function atualizarGrafico() {
  const ctx = document.getElementById("grafico");

  if (grafico) {
    grafico.destroy();
  }


  let saldo = 0;
  const labels = [];
  const dados = [];

  despesas.forEach((item, index) => {
    saldo += item.valor;
    labels.push(`Item ${index + 1}`);
    dados.push(saldo);
  });


  grafico = new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Saldo acumulado",
        data: dados,
        tension: 0.3
      }]
    }
  });
}


function criarItemNaLista(desc, val) {
  const li = document.createElement("li");

  const texto = document.createElement("span");
  texto.innerText = `${desc} - R$ ${formatarReal(val)}`;

  const btnRemover = document.createElement("button");
  btnRemover.innerText = "Limpar";
  btnRemover.classList.add("remover");

  btnRemover.addEventListener("click", () => {
    lista.removeChild(li);

    total -= val;
    atualizarTotal();

    despesas = despesas.filter(item => {
      return !(item.descricao === desc && item.valor === val);
    });

    salvarDados();
    atualizarGrafico();
  });


  li.appendChild(texto);
  li.appendChild(btnRemover);

  lista.appendChild(li);
}


function adicionarDespesa() {
  let desc = descricao.value.trim();
  let val = valor.value.trim();

  if (desc === "" || val === "") {
    alert("Preenche os campos 😅");
    return;
  }


  val = val.replace(",", ".");
  const valorNumero = parseFloat(val);

  if (isNaN(valorNumero)) {
    alert("Valor inválido 👀");
    return;
  }


  despesas.push({
    descricao: desc,
    valor: valorNumero
  });

  criarItemNaLista(desc, valorNumero);

  total += valorNumero;
  atualizarTotal();

  salvarDados();
  atualizarGrafico();

  limparCampos();
}


function carregarDados() {
  const dados = localStorage.getItem("despesas");

  if (dados) {
    despesas = JSON.parse(dados);

    despesas.forEach(item => {
      criarItemNaLista(item.descricao, item.valor);
      total += item.valor;
    });

    atualizarTotal();
    atualizarGrafico();
  }
}


botao.addEventListener("click", adicionarDespesa);

descricao.addEventListener("keypress", (e) => {
  if (e.key === "Enter") adicionarDespesa();
});

valor.addEventListener("keypress", (e) => {
  if (e.key === "Enter") adicionarDespesa();
});

carregarDados();



