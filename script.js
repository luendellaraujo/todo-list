// Seleciona o botão Adicionar
const button = document.querySelector('button')

// Seleciona o campo de input
const input = document.querySelector('input')

// Seleciona a lista onde as tarefas serão exibidas
const fullList = document.querySelector('ul')

// Array para guardar todas as tarefas que o usuário digitar
let listItems = []

// Função para adicionar nova tarefa à lista
function addTask() {
    // Verifica se o campo de texto está vazio
    if (input.value == '') {
        // Se estiver vazio, mostra um alerta na tela
        alert('Digite algo antes de adicionar!')

        // Sai da função se estiver vazio
        return;
    }

    //    Adiciona a nova tarefa (como um objeto) ao array 'listItems'
    listItems.push({ // .push() -> Adiciona o novo objeto (a nova tarefa) no final do array 'listItems'
        task: input.value, // O texto da tarefa é o que foi digitado no input
        completed: false // A tarefa começa como "não concluída"
    })

    // Limpa o campo de texto depois que a tarefa foi adicionada
    input.value = ''

    // Chama a função que mostra as tarefas na tela para atualizar a lista
    showTask()
}

// Função que exibe todas as tarefas na tela
function showTask() {
    // Cria uma variável para guardar todo o HTML dos itens da list
    let newLi = ''

    // Passa por cada item do nosso array de tarefas
    listItems.forEach((item, index) => {
        // Para cada item, cria o HTML do 'li' e junta na nossa variável 'newLi'
        newLi = newLi + `
          <li class="${item.completed && "done"}">
            <img src="./assets/checked.png" alt="checked" onclick="finishTask(${index})">
            <p>${item.task}</p>
            <img src="./assets/trash.png" alt="delete" onclick="deleteTask(${index})">
        </li>
        `
    })

    // Coloca todo o HTML criado dentro da lista no arquivo HTML
    fullList.innerHTML = newLi

    // Salva a lista de tarefas no armazenamento local do navegador para não perdê-la
    localStorage.setItem('list', JSON.stringify(listItems))
    /*
      localStorage -> É a memória do navegador, usada para guardar dados que não somem ao fechar a página
      .setItem('chave', 'valor') -> Comando para guardar um item no localStorage
      JSON.stringify(listItems) -> Converte o array 'listItems' para o formato de texto, pois o localStorage só guarda texto
    */
}

// Função que marcar/desmarcar a tarefa como concluída
function finishTask(index) {
    // Acessa a tarefa pela sua posição (index) e inverte o valor de 'completed'
    listItems[index].completed = !listItems[index].completed

    // Chama a função de mostrar tarefas para atualizar a tela com a mudança
    showTask()
}

// Função que remove a tarefa da lista
function deleteTask(index) {
    // Remove 1 item do array de tarefas na posição (index) que foi clicada 
    listItems.splice(index, 1)  // .splice(posição, quantidade) -> Remove itens de um array. Aqui, ele remove 1 item na posição 'index'

    // Chama a função de mostrar tarefas para atualizar a tela sem o item deletado
    showTask()
}

// Função que carrega tarefas salvas
function reloadTask() {
    // Pega as tarefas que foram salvas anteriormente no armazenamento local
    const taskLocalStorage = localStorage.getItem('list')

    // Se existir alguma tarefa salva
    if (taskLocalStorage) {
        // Carrega as tarefas salvas de volta para o array
        listItems = JSON.parse(taskLocalStorage) // JSON.parse(texto) -> Converte o texto pego do localStorage de volta para um Array JavaScript
    }

    // Chama a função de mostrar tarefas para exibir os itens que foram carregados
    showTask()
}

// Executa a função para carregar as tarefas salvas assim que a página é aberta
reloadTask()

// Adiciona evento de click no botão para chamar addTask
button.addEventListener('click', addTask)