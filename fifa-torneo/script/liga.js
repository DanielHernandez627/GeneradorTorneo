function addTeamLiga() {
  const teamInput = document.getElementById("teamInput");
  const teamName = teamInput.value.trim();
  if (teamName && !equipos.includes(teamName)) {
    equipos.push(teamName);
    const li = document.createElement("li");
    li.textContent = teamName;
    document.getElementById("teamList").appendChild(li);
    teamInput.value = "";
  }
}

function generateFixtureLiga() {
  if (equipos.length < 2) {
    alert("Agrega al menos 2 equipos.");
    return;
  }

  if (equipos.length % 2 !== 0) equipos.push("Descansa");

  fixture = createRoundRobin(equipos);
  standings = equipos.map(t => ({ team: t, pts: 0, gf: 0, gc: 0, dg: 0 }));

  document.getElementById("fixtureSection").style.display = "block";
  document.getElementById("tableSection").style.display = "block";

  currentMatchday = 0;
  renderFixtureLiga();
  updateTableLiga();
}

function createRoundRobin(teams) {
  const rounds = [];
  const n = teams.length;
  const half = n / 2;
  const teamList = [...teams];

  for (let r = 0; r < (n - 1) * 2; r++) {
    const round = [];
    for (let i = 0; i < half; i++) {
      const t1 = teamList[i];
      const t2 = teamList[n - 1 - i];
      if (t1 !== "Descansa" && t2 !== "Descansa") {
        if (r < n - 1) round.push([t1, t2]); 
        else round.push([t2, t1]); 
      }
    }
    rounds.push(round);
    teamList.splice(1, 0, teamList.pop());
  }
  return rounds;
}

function renderFixtureLiga() {
  const fixtureDiv = document.getElementById("fixture");
  fixtureDiv.innerHTML = "";

  if (currentMatchday >= fixture.length) {
    alert("La liga ha terminado.");
    return;
  }

  const round = fixture[currentMatchday];
  const roundDiv = document.createElement("div");
  roundDiv.innerHTML = `<h3>Fecha ${currentMatchday + 1}</h3>`;

  round.forEach((match, i) => {
    roundDiv.innerHTML += `
      <div>
        ${match[0]} <input type="number" id="scoreA_${currentMatchday}_${i}" style="width:40px">
        vs 
        <input type="number" id="scoreB_${currentMatchday}_${i}" style="width:40px"> ${match[1]}
      </div>
    `;
  });

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Guardar Fecha";
  saveBtn.onclick = () => saveResultsLiga(currentMatchday);

  roundDiv.appendChild(saveBtn);
  fixtureDiv.appendChild(roundDiv);
}

function saveResultsLiga(roundIndex) {
  const round = fixture[roundIndex];
  let allFilled = true;

  round.forEach((match, i) => {
    const scoreA = parseInt(document.getElementById(`scoreA_${roundIndex}_${i}`).value);
    const scoreB = parseInt(document.getElementById(`scoreB_${roundIndex}_${i}`).value);

    if (isNaN(scoreA) || isNaN(scoreB)) {
      allFilled = false;
      return;
    }

    updateStandingsLiga(match[0], match[1], scoreA, scoreB);
  });

  if (!allFilled) {
    alert("Por favor completa todos los marcadores antes de continuar.");
    return;
  }

  updateTableLiga();
  currentMatchday++;
  renderFixtureLiga();
}

function updateStandingsLiga(teamA, teamB, scoreA, scoreB) {
  const ta = standings.find(t => t.team === teamA);
  const tb = standings.find(t => t.team === teamB);

  ta.gf += scoreA; ta.gc += scoreB;
  tb.gf += scoreB; tb.gc += scoreA;
  ta.dg = ta.gf - ta.gc;
  tb.dg = tb.gf - tb.gc;

  if (scoreA > scoreB) ta.pts += 3;
  else if (scoreB > scoreA) tb.pts += 3;
  else { ta.pts += 1; tb.pts += 1; }
}

function updateTableLiga() {
  standings.sort((a, b) => b.pts - a.pts || b.dg - a.dg || b.gf - a.gf);
  const tbody = document.querySelector("#standings tbody");
  tbody.innerHTML = "";
  standings.forEach(t => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${t.team}</td>
      <td>${t.pts}</td>
      <td>${t.gf}</td>
      <td>${t.gc}</td>
      <td>${t.dg}</td>
    `;
    tbody.appendChild(tr);
  });
}
