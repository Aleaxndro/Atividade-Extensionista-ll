
const $startGameButton = document.querySelector(".start-quiz")
const $nextQuestionButton = document.querySelector(".next-question")
const $questionsContainer = document.querySelector(".questions-container")
const $questionText = document.querySelector(".question")
const $answersContainer = document.querySelector(".answers-container")
const $answers = document.querySelectorAll(".answer")

let currentQuestionIndex = 0
let totalCorrect = 0

$startGameButton.addEventListener("click", startGame)
$nextQuestionButton.addEventListener("click", displayNextQuestion)

function startGame() {
  $startGameButton.classList.add("hide")
  $questionsContainer.classList.remove("hide")
  displayNextQuestion()
}

function displayNextQuestion() {
  resetState()
  
  if (questions.length === currentQuestionIndex) {
    return finishGame()
  }

  $questionText.textContent = questions[currentQuestionIndex].question
  questions[currentQuestionIndex].answers.forEach(answer => {
    const newAsnwer = document.createElement("button")
    newAsnwer.classList.add("button", "answer")
    newAsnwer.textContent = answer.text
    if (answer.correct) {
      newAsnwer.dataset.correct = answer.correct
    }
    $answersContainer.appendChild(newAsnwer)

    newAsnwer.addEventListener("click", selectAnswer)
  })
}

function resetState() {
  while($answersContainer.firstChild) {
    $answersContainer.removeChild($answersContainer.firstChild)
  }

  document.body.removeAttribute("class")
  $nextQuestionButton.classList.add("hide")
}

function selectAnswer(event) {
  const answerClicked = event.target

  if (answerClicked.dataset.correct) {
    document.body.classList.add("correct")
    totalCorrect++
  } else {
    document.body.classList.add("incorrect") 
  }

  document.querySelectorAll(".answer").forEach(button => {
    button.disabled = true

    if (button.dataset.correct) {
      button.classList.add("correct")
    } else {
      button.classList.add("incorrect")
    }
  })
  
  $nextQuestionButton.classList.remove("hide")
  currentQuestionIndex++
}

function finishGame() {
  const totalQuestions = questions.length
  const performance = Math.floor(totalCorrect * 100 / totalQuestions)
  
  let message = ""

  switch (true) {
    case (performance >= 90):
      message = "Excelente :)"
      break
    case (performance >= 70):
      message = "Muito bom :)"
      break
    case (performance >= 50):
      message = "Bom"
      break
    default:
      message = "Pode melhorar :("
  }

  $questionsContainer.innerHTML = 
  `
    <p class="final-message">
      Você acertou ${totalCorrect} de ${totalQuestions} questões!
      <span>Resultado: ${message}</span>
    </p>
    <button 
      onclick=window.location.reload() 
      class="button"
    >
      Refazer teste
    </button>
  `
}


const questions = [
  {
    question: "Quanto é a raiz quadrada de 9",
    answers: [
      { text: "43", correct: false },
      { text: "5", correct: false },
      { text: "3", correct: true },
      { text: "0", correct: false }
    ]
  },
  {
    question: "Quanto é 20/4?",
    answers: [
      { text: "5", correct: true },
      { text: "4", correct: false },
      { text: "33", correct: false },
      { text: "21", correct: false }
    ]
  },
  {
    question: 'Quanto é 5 x 5?',
    answers: [
      { text: '25', correct: true },
      { text: '5', correct: false },
      { text: '52', correct: false },
      { text: "22", correct: false }
    ]
  },
  {
    question: 'Quanto é 10 - 4?',
    answers: [
      { text: "14", correct: false },
      { text: "6", correct: true }
    ]
  },
  {
    question: 'Quanto é 111 + 222?',
    answers: [
      { text: '112', correct: false },
      { text: '333', correct: true },
      { text: '300', correct: false },
      { text: '400', correct: false }
    ]
  },
  {
    question: 'Quanto é 31 - 11?',
    answers: [
      { text: '21', correct: false },
      { text: '20', correct: true },
      { text: '41', correct: false },
      { text: '10', correct: false }
    ]
  },
  {
    question: 'Sou antecessor do número 54 e sucessor do número 52, quem eu sou?',
    answers: [
      { text: '35', correct: false },
      { text: '51', correct: false },
      { text: '15', correct: false },
      { text: '53', correct: true },
    ]
  },
]
