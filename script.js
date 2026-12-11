document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     1. NAVEGACIÓN GLOBAL ENTRE LAS 3 PANTALLAS
     ========================================================= */
  const navButtons = document.querySelectorAll(".nav-btn");
  const screens = document.querySelectorAll(".screen");

  navButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;

      navButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      screens.forEach((s) => s.classList.remove("active"));
      document.getElementById(targetId).classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  /* =========================================================
     2. DISEÑO INCLUSIVO: A+ / A- Y ALTO CONTRASTE
     ========================================================= */
  let currentFontSize = 16;
  const htmlEl = document.documentElement;

  document.getElementById("btn-font-inc").addEventListener("click", () => {
    if (currentFontSize < 22) {
      currentFontSize += 2;
      htmlEl.style.fontSize = `${currentFontSize}px`;
    }
  });

  document.getElementById("btn-font-dec").addEventListener("click", () => {
    if (currentFontSize > 12) {
      currentFontSize -= 2;
      htmlEl.style.fontSize = `${currentFontSize}px`;
    }
  });

  const btnContrast = document.getElementById("btn-contrast");
  btnContrast.addEventListener("click", () => {
    const isHigh = document.body.classList.toggle("high-contrast");
    btnContrast.setAttribute("aria-pressed", String(isHigh));
  });

  /* =========================================================
     3. MODAL DE CONFIRMACIÓN (POSTULAR E INSCRIBIRME)
     ========================================================= */
  const modal = document.getElementById("confirm-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalMsg = document.getElementById("modal-message");
  const trackerJob = document.getElementById("tracker-job");

  function openModal(title, message) {
    modalTitle.textContent = title;
    modalMsg.textContent = message;
    modal.classList.remove("hidden");
  }

  document.getElementById("btn-close-modal").addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  document.querySelectorAll(".btn-apply").forEach((btn) => {
    btn.addEventListener("click", () => {
      const jobName = btn.dataset.job;
      if (trackerJob) trackerJob.textContent = jobName;
      openModal(
        "¡CV enviado correctamente!",
        `Tu postulación para "${jobName}" fue registrada con éxito. Recibirás avisos de cada cambio de estado.`
      );
    });
  });

  /* =========================================================
     4. PANTALLA 1: BUSCADOR, VOZ (VUI), STEPPER Y CONTROL IA
     ========================================================= */
  const searchInput = document.getElementById("job-search");
  const jobCards = document.querySelectorAll(".job-card");
  const voiceBtn = document.getElementById("btn-voice");
  const voiceStatus = document.getElementById("voice-status");

  function filterJobs(query) {
    const q = query.trim().toLowerCase();
    jobCards.forEach((card) => {
      const text = (card.textContent + " " + card.dataset.keywords).toLowerCase();
      card.style.display = text.includes(q) ? "block" : "none";
    });
  }

  searchInput.addEventListener("input", () => filterJobs(searchInput.value));

  document.getElementById("btn-clear-search").addEventListener("click", () => {
    searchInput.value = "";
    filterJobs("");
    voiceStatus.textContent = "Búsqueda limpiada. Mostrando todas las vacantes.";
  });

  // Simulación de búsqueda por voz (VUI)
  voiceBtn.addEventListener("click", () => {
    voiceBtn.disabled = true;
    voiceStatus.textContent = "🎤 Escuchando... di el puesto o modalidad que buscas.";
    setTimeout(() => {
      const simulatedPhrase = "Remoto";
      searchInput.value = simulatedPhrase;
      filterJobs(simulatedPhrase);
      voiceStatus.textContent = `Voz reconocida: "${simulatedPhrase}". Puedes editar el texto arriba si deseas cambiar la búsqueda.`;
      voiceBtn.disabled = false;
    }, 1100);
  });

  // Simular avance del Stepper de postulación
  let currentStep = 2;
  document.getElementById("btn-advance-step").addEventListener("click", () => {
    currentStep = currentStep >= 3 ? 1 : currentStep + 1;
    for (let i = 1; i <= 3; i++) {
      const el = document.getElementById(`step-${i}`);
      el.classList.remove("completed", "active");
      if (i < currentStep) el.classList.add("completed");
      if (i === currentStep) el.classList.add("active");
    }
  });

  // Control IA (Editar criterios y Desactivar IA)
  let aiActive = true;
  const btnToggleAi = document.getElementById("btn-toggle-ai");
  const aiStateLabel = document.getElementById("ai-state-label");
  const aiPausedBanner = document.getElementById("ai-paused-banner");
  const aiBadges = document.querySelectorAll(".ai-match-badge");
  const criteriaForm = document.getElementById("criteria-form");
  const aiCriteriaSummary = document.getElementById("ai-criteria-summary");

  document.getElementById("btn-edit-criteria").addEventListener("click", () => {
    criteriaForm.classList.toggle("hidden");
  });

  criteriaForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const modality = document.getElementById("crit-modality").value;
    const salary = document.getElementById("crit-salary").value;
    aiCriteriaSummary.textContent = `Criterios: Sin experiencia · Modalidad: ${modality} · Sueldo mín: S/ ${salary}.`;
    criteriaForm.classList.add("hidden");
    if (modality !== "Todas") {
      searchInput.value = modality;
      filterJobs(modality);
    } else {
      searchInput.value = "";
      filterJobs("");
    }
  });

  btnToggleAi.addEventListener("click", () => {
    aiActive = !aiActive;
    aiStateLabel.textContent = aiActive ? "Activa" : "Pausada";
    aiStateLabel.className = aiActive ? "status-on" : "status-off";
    btnToggleAi.textContent = aiActive ? "Desactivar IA" : "Reactivar IA";
    aiPausedBanner.classList.toggle("hidden", aiActive);
    aiBadges.forEach((b) => b.classList.toggle("hidden", !aiActive));
  });

  /* =========================================================
     5. PANTALLA 2: COMPARADOR DE OFERTAS Y CHAT IA
     ========================================================= */
  const proOffers = [
    {
      id: "frontend",
      title: "Líder Técnico Frontend (TechAndes)",
      salary: "S/ 7,500 mensuales",
      modality: "100% Remoto",
      location: "Lima / Todo el Perú",
      benefits: "Planilla completa, EPS 80%, bono de capacitación",
      required: "3+ años en JS/CSS moderno, liderazgo de equipo"
    },
    {
      id: "pm",
      title: "Product Manager Senior (FinNova)",
      salary: "S/ 9,200 mensuales",
      modality: "Híbrido (2 días oficina)",
      location: "San Isidro, Lima",
      benefits: "Bono anual por metas, horario flexible, EPS 100%",
      required: "4+ años en gestión de producto digital e inglés intermedio"
    },
    {
      id: "cloud",
      title: "Arquitecto Cloud (DataCorp)",
      salary: "S/ 10,500 mensuales",
      modality: "100% Remoto",
      location: "Perú / Latam",
      benefits: "Seguro EPS 100%, equipamiento completo, 15 días extra",
      required: "Certificación AWS o Azure vigente (indispensable)"
    }
  ];

  const selectA = document.getElementById("select-offer-a");
  const selectB = document.getElementById("select-offer-b");
  const thA = document.getElementById("th-offer-a");
  const thB = document.getElementById("th-offer-b");
  const compareTbody = document.getElementById("compare-tbody");

  proOffers.forEach((offer, idx) => {
    selectA.add(new Option(offer.title, offer.id, idx === 0, idx === 0));
    selectB.add(new Option(offer.title, offer.id, idx === 1, idx === 1));
  });

  function renderComparison() {
    const offerA = proOffers.find((o) => o.id === selectA.value);
    const offerB = proOffers.find((o) => o.id === selectB.value);
    thA.textContent = offerA.title;
    thB.textContent = offerB.title;

    const rows = [
      ["Remuneración", offerA.salary, offerB.salary],
      ["Modalidad", offerA.modality, offerB.modality],
      ["Ubicación", offerA.location, offerB.location],
      ["Beneficios", offerA.benefits, offerB.benefits],
      ["Requisitos indispensables", offerA.required, offerB.required]
    ];

    compareTbody.innerHTML = rows
      .map(
        ([label, valA, valB]) => `
        <tr>
          <td><strong>${label}</strong></td>
          <td>${valA}</td>
          <td>${valB}</td>
        </tr>`
      )
      .join("");
  }

  renderComparison();
  document.getElementById("btn-compare").addEventListener("click", renderComparison);

  // Chat IA + Controles
  const chatPanel = document.getElementById("chat-panel");
  const chatReopenBox = document.getElementById("chat-reopen-box");
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const sourceBox = document.getElementById("chat-source-box");

  function appendMsg(text, sender) {
    const div = document.createElement("div");
    div.className = `msg ${sender}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function getBotReply(question) {
    const q = question.toLowerCase();
    if (q.includes("paga") || q.includes("sueldo") || q.includes("salario")) {
      return "Arquitecto Cloud ofrece la mayor remuneración (S/ 10,500), seguido de Product Manager Senior (S/ 9,200).";
    }
    if (q.includes("requisito") || q.includes("indispensable")) {
      return "Ten cuidado con el requisito excluyente: Arquitecto Cloud exige certificación AWS/Azure vigente; Product Manager pide inglés intermedio.";
    }
    if (q.includes("remoto") || q.includes("modalidad")) {
      return "Tanto Líder Técnico Frontend como Arquitecto Cloud son 100% remotos. Product Manager es híbrido en San Isidro.";
    }
    return "Según las fichas oficiales, puedes revisar sueldos, beneficios y requisitos indispensables en la tabla comparadora. ¿Deseas filtrar por modalidad o sueldo?";
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    appendMsg(text, "user");
    chatInput.value = "";
    setTimeout(() => appendMsg(getBotReply(text), "bot"), 350);
  });

  document.querySelectorAll(".prompt-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const q = pill.dataset.q;
      appendMsg(q, "user");
      setTimeout(() => appendMsg(getBotReply(q), "bot"), 300);
    });
  });

  document.getElementById("btn-chat-source").addEventListener("click", () => {
    sourceBox.classList.toggle("hidden");
  });

  document.getElementById("btn-chat-clear").addEventListener("click", () => {
    chatMessages.innerHTML =
      '<div class="msg bot">Historial borrado. ¿En qué puedo ayudarte ahora?</div>';
  });

  document.getElementById("btn-close-chat").addEventListener("click", () => {
    chatPanel.classList.add("hidden");
    chatReopenBox.classList.remove("hidden");
  });

  document.getElementById("btn-reopen-chat").addEventListener("click", () => {
    chatReopenBox.classList.add("hidden");
    chatPanel.classList.remove("hidden");
  });

  /* =========================================================
     6. PANTALLA 3: CURSOS, GLOSARIO Y MAPEO DE HABILIDADES IA
     ========================================================= */
  document.querySelectorAll(".btn-enroll").forEach((btn) => {
    btn.addEventListener("click", () => {
      const course = btn.dataset.course;
      btn.textContent = "Inscrito ✓";
      btn.disabled = true;
      openModal(
        "¡Inscripción confirmada!",
        `Te has inscrito en "${course}". Ya puedes continuar tu avance desde tu perfil.`
      );
    });
  });

  // Glosario rápido
  const glossaryData = {
    KPI: "<strong>KPI (Indicador Clave de Desempeño):</strong> Es simplemente un número o meta que la empresa usa para medir si un trabajo va bien (por ejemplo, cantidad de clientes atendidos al mes).",
    Scrum: "<strong>Scrum:</strong> Una forma de trabajar en equipo dividiendo un proyecto grande en metas cortas de 1 a 2 semanas para entregar avances rápidos.",
    CRM: "<strong>CRM:</strong> Un programa (como una agenda inteligente) donde las empresas guardan los datos, compras y consultas de sus clientes.",
    UX: "<strong>UX (Experiencia de Usuario):</strong> Qué tan fácil, clara y agradable es una página web o aplicación para la persona que la usa.",
    Onboarding: "<strong>Onboarding:</strong> El proceso de bienvenida y capacitación inicial cuando entras a un nuevo trabajo."
  };

  const glossaryBtns = document.querySelectorAll(".glossary-btn");
  const glossaryOutput = document.getElementById("glossary-output");

  glossaryBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      glossaryBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      glossaryOutput.innerHTML = glossaryData[btn.dataset.term];
    });
  });

  // Mapeador de Habilidades Transferibles con IA
  let userSkills = ["Atención al cliente", "Excel avanzado", "Resolución de problemas"];

  const sectorCatalog = [
    {
      name: "Soporte Técnico y Customer Success (Tech)",
      matches: ["Atención al cliente", "Resolución de problemas", "Redacción y comunicación"],
      desc: "Acompañamiento a usuarios de plataformas digitales."
    },
    {
      name: "Análisis de Datos y Operaciones",
      matches: ["Excel avanzado", "Resolución de problemas"],
      desc: "Organización de reportes y mejora de procesos empresariales."
    },
    {
      name: "Gestión de Proyectos Digitales",
      matches: ["Liderazgo de equipos", "Redacción y comunicación", "Resolución de problemas"],
      desc: "Coordinación de equipos y cronogramas en proyectos ágiles."
    },
    {
      name: "Diseño de Productos Digitales (UX/UI)",
      matches: ["Diseño visual", "Atención al cliente", "Resolución de problemas"],
      desc: "Creación de interfaces claras pensando en las necesidades del usuario."
    }
  ];

  const activeSkillsEl = document.getElementById("active-skills");
  const sectorResultsEl = document.getElementById("sector-results");
  const newSkillSelect = document.getElementById("new-skill-select");

  function renderSkillsAndSectors() {
    if (userSkills.length === 0) {
      activeSkillsEl.innerHTML = '<span class="small-text">No hay habilidades seleccionadas. Agrega al menos una abajo.</span>';
      sectorResultsEl.innerHTML = '<p class="small-text">Agrega habilidades para que la IA calcule sectores compatibles.</p>';
      return;
    }

    activeSkillsEl.innerHTML = userSkills
      .map(
        (skill) => `
        <span class="skill-tag">
          ${skill}
          <button class="skill-remove" data-skill="${skill}" aria-label="Quitar ${skill}">×</button>
        </span>`
      )
      .join("");

    activeSkillsEl.querySelectorAll(".skill-remove").forEach((btn) => {
      btn.addEventListener("click", () => {
        userSkills = userSkills.filter((s) => s !== btn.dataset.skill);
        renderSkillsAndSectors();
      });
    });

    const scored = sectorCatalog
      .map((sector) => {
        const hitCount = sector.matches.filter((m) => userSkills.includes(m)).length;
        const pct = Math.min(98, Math.round((hitCount / sector.matches.length) * 100));
        return { ...sector, pct };
      })
      .filter((s) => s.pct > 0)
      .sort((a, b) => b.pct - a.pct);

    sectorResultsEl.innerHTML = scored
      .map(
        (s) => `
        <div class="sector-card">
          <div class="sector-card-head">
            <span>${s.name}</span>
            <span class="match-pct">${s.pct}% afín</span>
          </div>
          <p class="small-text">${s.desc}</p>
        </div>`
      )
      .join("");
  }

  document.getElementById("add-skill-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = newSkillSelect.value;
    if (val && !userSkills.includes(val)) {
      userSkills.push(val);
      renderSkillsAndSectors();
    }
    newSkillSelect.value = "";
  });

  renderSkillsAndSectors();
});