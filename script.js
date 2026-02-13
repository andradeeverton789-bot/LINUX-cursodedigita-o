// --- ESCUTAR O TECLADO (CORRIGIDO PARA LINUX/CHROMEOS) ---

const hiddenInput = document.getElementById('hidden-input');

// Garante que o input escondido sempre tenha foco ao clicar na tela de jogo
document.getElementById('game-screen').addEventListener('click', () => {
    hiddenInput.focus();
});

// Usamos 'beforeinput' porque ele captura o caractere final (ex: 'á') 
// antes dele aparecer no campo, funcionando perfeitamente em sistemas Linux.
hiddenInput.addEventListener('beforeinput', (e) => {
    if (!gameActive) return;

    const typedChar = e.data; // Captura o caractere processado (com acento)
    
    // Cancela a inserção real no input para ele ficar sempre vazio
    e.preventDefault(); 

    if (typedChar) {
        handleTyping(typedChar);
    }
});

// Mantivemos o keydown APENAS para teclas de controle como Backspace, se necessário
document.addEventListener('keydown', (e) => {
    if (!gameActive) return;
    hiddenInput.focus(); // Força o foco no input
    
    // Se quiser implementar Backspace no futuro:
    if (e.key === "Backspace") {
        // Lógica de voltar caractere (opcional)
    }
});

function handleTyping(typedChar) {
    const text = levelsData[currentLevelIndex].text;
    const charSpans = textDisplay.querySelectorAll('.char');
    const expectedChar = text[currentCharIndex];
    
    if (typedChar === expectedChar) {
        // Acertou
        charSpans[currentCharIndex].classList.remove('current', 'incorrect');
        charSpans[currentCharIndex].classList.add('correct');
        
        errorsInRow = 0;
        hintBox.classList.add('hidden');
        currentCharIndex++;

        // Verifica se terminou o nível
        if (currentCharIndex >= text.length) {
            finishLevel(true);
        } else {
            charSpans[currentCharIndex].classList.add('current');
        }
    } else {
        // Errou
        charSpans[currentCharIndex].classList.add('incorrect');
        errorsInRow++;
        
        if (errorsInRow >= 3) {
            showHint(expectedChar);
        }
    }
}

// Atualize sua função startLevel para dar foco ao input
function startLevel(index) {
    // ... seu código anterior de inicialização ...
    
    switchScreen('game');
    
    // Importante: dar foco imediato para capturar o teclado
    setTimeout(() => {
        hiddenInput.value = "";
        hiddenInput.focus();
    }, 100);

    // ... resto do timer ...
}
