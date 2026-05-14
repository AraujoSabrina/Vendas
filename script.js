// Dados da aula interativa (4 etapas com cenários e feedback educativo)
const steps = [
    {
      title: "🎧 Etapa 1: Primeiro contato",
      description: "Um lead responde sua mensagem dizendo: 'Estou interessado, mas acho que está caro demais.' Qual mindset você aciona primeiro?",
      options: [
        { text: "Mindset de Crescimento: entender a objeção como oportunidade para educar sobre valor.", correct: true, feedback: "Excelente! Você usou o Mindset de Crescimento para transformar objeção em diálogo." },
        { text: "Mentalidade de Escassez: oferecer um desconto imediato sem questionar.", correct: false, feedback: "Cuidado: ceder sem valorizar o produto pode desvalorizar sua oferta. Tente entender a real necessidade." }
      ]
    },
    {
      title: "💎 Etapa 2: Construindo valor",
      description: "O cliente pergunta: 'Por que devo comprar isso agora?'. Como aplicar a Mentalidade de Valor?",
      options: [
        { text: "Destacar funcionalidades técnicas, sem conexão com o resultado.", correct: false, feedback: "Funcionalidades sem valor geram pouca conexão. Foque na transformação!" },
        { text: "Explicar como o produto resolve uma dor específica e gera economia de tempo/dinheiro.", correct: true, feedback: "Perfeito! Você alinhou sua mensagem com a Mentalidade de Valor e aumentou a percepção de benefício." }
      ]
    },
    {
      title: "🛡️ Etapa 3: Resiliência em ação",
      description: "Após uma objeção dura, o cliente some. Qual postura representa resiliência e adaptabilidade?",
      options: [
        { text: "Desistir e focar em outro lead, sem tentar entender o ocorrido.", correct: false, feedback: "Desistir sem análise não é resiliência. Revise sua abordagem!" },
        { text: "Revisitar a conversa, enviar conteúdo de valor e perguntar se pode ajudar de outra forma.", correct: true, feedback: "Isso é resiliência! Você se adaptou e manteve o relacionamento aberto." }
      ]
    },
    {
      title: "🚀 Etapa 4: Fechamento com mentalidade vencedora",
      description: "Cliente demonstra sinais de compra mas pede mais um dia para pensar. Qual ação final alinhada com os mindsets?",
      options: [
        { text: "Usar urgência e pressionar com medo de perder a oferta.", correct: false, feedback: "Pressão excessiva quebra confiança. Busque um acordo genuíno." },
        { text: "Reafirmar valor, oferecer bônus de decisão e perguntar qual dúvida impede o fechamento.", correct: true, feedback: "Excelente! Você usou mentalidade de valor + resiliência para guiar ao fechamento ético." }
      ]
    }
  ];
  
  let currentStep = 0;
  let userAnswers = new Array(steps.length).fill(null);
  let quizCompleted = false;
  
  // Elementos DOM
  const classCard = document.getElementById("classCard");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const restartBtn = document.getElementById("restartBtn");
  const stepCounter = document.getElementById("stepCounter");
  const progressFill = document.getElementById("progressFill");
  const finalFeedbackDiv = document.getElementById("finalFeedback");
  
  function renderStep() {
    if (!classCard) return;
    const step = steps[currentStep];
    const isStepAnswered = userAnswers[currentStep] !== null;
    
    let optionsHtml = "";
    step.options.forEach((opt, idx) => {
      const isSelected = (userAnswers[currentStep] === idx);
      const selectedClass = isSelected ? "selected-option" : "";
      optionsHtml += `
        <div class="option-item ${selectedClass}" data-opt-index="${idx}" style="background: #f9f9ff; margin-bottom: 12px; padding: 14px 18px; border-radius: 60px; border: 1px solid #e2e8f0; cursor: pointer; transition: 0.1s;">
          <i class="fas ${isSelected ? 'fa-check-circle' : 'fa-circle'}"></i>
          <span style="margin-left: 12px;">${opt.text}</span>
        </div>
      `;
    });
    
    const feedbackHtml = (isStepAnswered && userAnswers[currentStep] !== null) 
      ? `<div class="feedback-message" style="margin-top: 20px; background: #eef2ff; padding: 12px; border-radius: 20px;"><i class="fas fa-lightbulb"></i> ${step.options[userAnswers[currentStep]].feedback}</div>`
      : "";
    
    const html = `
      <h3 style="font-size: 1.6rem; margin-bottom: 1rem;">${step.title}</h3>
      <p style="margin-bottom: 1.5rem; color: #334155;">${step.description}</p>
      <div class="options-container">
        ${optionsHtml}
      </div>
      ${feedbackHtml}
    `;
    classCard.innerHTML = html;
    
    // Adicionar listeners para cada opção
    document.querySelectorAll('.option-item').forEach(el => {
      el.addEventListener('click', (e) => {
        if (quizCompleted) return;
        const idx = parseInt(el.dataset.optIndex);
        userAnswers[currentStep] = idx;
        renderStep(); 
        updateProgressAndButtons();
        // Feedback final se for última etapa e todas respondidas
        checkFinalCompletion();
      });
    });
    
    updateProgressAndButtons();
  }
  
  function updateProgressAndButtons() {
    const answeredCount = userAnswers.filter(a => a !== null).length;
    const percent = (answeredCount / steps.length) * 100;
    progressFill.style.width = `${percent}%`;
    stepCounter.innerText = `Etapa ${currentStep+1} de ${steps.length}`;
    
    prevBtn.disabled = currentStep === 0;
    if (currentStep === steps.length - 1) {
      nextBtn.innerHTML = 'Finalizar <i class="fas fa-check"></i>';
    } else {
      nextBtn.innerHTML = 'Próximo <i class="fas fa-arrow-right"></i>';
    }
    
    // Atualizar se todas etapas respondidas mas não finalizou mensagem
  }
  
  function checkFinalCompletion() {
    const allAnswered = userAnswers.every(a => a !== null);
    if (allAnswered && !quizCompleted) {
      // Exibir mensagem de parabéns, mas não bloquear navegação
      finalFeedbackDiv.innerHTML = `
        <div style="background:#dcfce7; padding:1rem; border-radius:2rem;">
          🎉 Parabéns! Você concluiu a aula interativa com todos os mindsets aplicados! 🎉<br>
          <strong>Resultado:</strong> Você está pronto para vender com mais confiança e mentalidade vencedora!
        </div>
      `;
      quizCompleted = true;
    } else if (!allAnswered) {
      if(quizCompleted) quizCompleted = false;
      if (allAnswered === false && finalFeedbackDiv.innerHTML !== "") {
        finalFeedbackDiv.innerHTML = "";
      }
    }
  }
  
  function nextStep() {
    if (currentStep < steps.length - 1) {
      currentStep++;
      renderStep();
    } else {
      if (userAnswers.every(a => a !== null)) {
        finalFeedbackDiv.innerHTML = `
          <div style="background:#dbeafe; padding:1rem; border-radius:2rem;">
            🚀 Curso concluído com sucesso! Agora você domina os mindsets essenciais para vendas. <br>
            👉 Não perca a oferta exclusiva da seção abaixo e continue evoluindo!
          </div>
        `;
        quizCompleted = true;
        // scroll suave para ver resultado
        document.getElementById("finalFeedback").scrollIntoView({ behavior: "smooth", block: "nearest" });
      } else {
        alert("Por favor, responda todas as etapas antes de finalizar a aula.");
      }
    }
  }
  
  function prevStep() {
    if (currentStep > 0) {
      currentStep--;
      renderStep();
    }
  }
  
  function restartClass() {
    userAnswers = new Array(steps.length).fill(null);
    currentStep = 0;
    quizCompleted = false;
    finalFeedbackDiv.innerHTML = "";
    renderStep();
  }
  
  // Event listeners
  prevBtn.addEventListener("click", prevStep);
  nextBtn.addEventListener("click", nextStep);
  restartBtn.addEventListener("click", restartClass);
  
  // mobile menu
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
    document.querySelectorAll(".mobile-menu a").forEach(link => {
      link.addEventListener("click", () => mobileMenu.classList.remove("active"));
    });
  }
  
  // botão compra simulada
  const buyBtn = document.getElementById("buyButton");
  if(buyBtn) {
    buyBtn.addEventListener("click", () => {
      alert("🎉 Obrigado por confiar! Você será redirecionado para a área de pagamento (simulação).");
    });
  }
  
  // Inicialização
  renderStep();