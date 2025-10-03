// ======================
// Función para iniciar la final
// ======================
function startFinalLogic() {
  const standingsRows = Array.from(document.querySelector("#quadrangularTable tbody").rows);
  finalistas = standingsRows.slice(0, 2).map(r => r.cells[0].textContent);

  if (finalistas.length < 2) {
    alert("No hay suficientes equipos para la final");
    return;
  }

  finalFixture = [
    { home: finalistas[0], away: finalistas[1], score: null },
    { home: finalistas[1], away: finalistas[0], score: null }
  ];

  document.getElementById("finalSection").style.display = "block";
  showFinal();
}

// ======================
// Mostrar partidos de la final
// ======================
function showFinal() {
  const div = document.getElementById("finalFixture");
  div.innerHTML = "";

  finalFixture.forEach((match, i) => {
    div.innerHTML += `
      <div>
        ${match.home} vs ${match.away}
        <input type="number" min="0" id="finalHome${i}">
        <input type="number" min="0" id="finalAway${i}">
      </div>
    `;
  });

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Guardar Final";
  saveBtn.onclick = saveFinalResults;
  div.appendChild(saveBtn);

  // Mostrar mensaje de estado de la variable global
  console.log("⚽ Esperando resultados de la final. valorGlobalFinal aún vacío.");
}

// ======================
// Guardar resultados de la final
// ======================
function saveFinalResults() {
  finalFixture.forEach((match, i) => {
    const gH = parseInt(document.getElementById(`finalHome${i}`).value);
    const gA = parseInt(document.getElementById(`finalAway${i}`).value);
    if (!isNaN(gH) && !isNaN(gA)) {
      match.score = [gH, gA];
    }
  });

  if (finalFixture.every(m => m.score !== null)) {
    const total1 = finalFixture[0].score[0] + finalFixture[1].score[1];
    const total2 = finalFixture[0].score[1] + finalFixture[1].score[0];

    const champion = total1 > total2 ? finalistas[0] :
                     total2 > total1 ? finalistas[1] :
                     "Empate - Definir por penales";

    document.getElementById("champion").textContent = `🏆 Campeón: ${champion}`;

    // Guardar valores globales de la final
    valorGlobalFinal = {
      finalistas,
      partidos: finalFixture,
      marcadorGlobal: [total1, total2],
      campeon: champion
    };

    console.log("✅ Final guardada en valorGlobalFinal:", valorGlobalFinal);
  } else {
    alert("Por favor completa todos los resultados de la final antes de guardar.");
  }
}