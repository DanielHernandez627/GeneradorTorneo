function startCuadrangular() {
  const standingsRows = Array.from(document.querySelector("#standings tbody").rows);
  cuadrangularEquipos = standingsRows.slice(0, 4).map(row => row.cells[0].textContent);

  cuadrangularFixture = [];
  for (let i = 0; i < cuadrangularEquipos.length; i++) {
    for (let j = i + 1; j < cuadrangularEquipos.length; j++) {
      cuadrangularFixture.push({ home: cuadrangularEquipos[i], away: cuadrangularEquipos[j], score: null });
      cuadrangularFixture.push({ home: cuadrangularEquipos[j], away: cuadrangularEquipos[i], score: null });
    }
  }

  cuadrangularRound = 0;
  document.getElementById("quadrangularSection").style.display = "block";
  showCuadrangularRound();
  updateStandingsCuadrangular();
}

function showCuadrangularRound() {
  const div = document.getElementById("quadrangularFixture");
  div.innerHTML = "";

  const matchesPerRound = cuadrangularEquipos.length / 2;
  const roundMatches = cuadrangularFixture.slice(
    cuadrangularRound * matchesPerRound,
    (cuadrangularRound + 1) * matchesPerRound
  );

  roundMatches.forEach((match, index) => {
    const row = document.createElement("div");
    row.innerHTML = `
      ${match.home} vs ${match.away}
      <input type="number" min="0" id="cuadHome${index}">
      <input type="number" min="0" id="cuadAway${index}">
    `;
    div.appendChild(row);
  });

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Guardar Fecha";
  saveBtn.onclick = () => setResultsCuadrangular(roundMatches);
  div.appendChild(saveBtn);
}

function setResultsCuadrangular(roundMatches) {
  roundMatches.forEach((match, i) => {
    const gH = parseInt(document.getElementById(`cuadHome${i}`).value);
    const gA = parseInt(document.getElementById(`cuadAway${i}`).value);
    if (!isNaN(gH) && !isNaN(gA)) {
      match.score = [gH, gA];
    }
  });

  updateStandingsCuadrangular();

  if (roundMatches.every(m => m.score !== null)) {
    cuadrangularRound++;
    if (cuadrangularRound * (cuadrangularEquipos.length / 2) < cuadrangularFixture.length) {
      showCuadrangularRound();
    } else {
      alert("Cuadrangular terminado");
    }
  }
}

function updateStandingsCuadrangular() {
  const tbody = document.querySelector("#quadrangularTable tbody");
  tbody.innerHTML = "";

  const standings = cuadrangularEquipos.map(team => ({
    team, points: 0, gf: 0, gc: 0, dg: 0
  }));

  cuadrangularFixture.forEach(match => {
    if (match.score) {
      const [gH, gA] = match.score;
      const home = standings.find(t => t.team === match.home);
      const away = standings.find(t => t.team === match.away);

      home.gf += gH; home.gc += gA;
      away.gf += gA; away.gc += gH;
      home.dg = home.gf - home.gc;
      away.dg = away.gf - away.gc;

      if (gH > gA) home.points += 3;
      else if (gH < gA) away.points += 3;
      else { home.points++; away.points++; }
    }
  });

  standings.sort((a, b) => b.points - a.points || b.dg - a.dg || b.gf - a.gf);

  standings.forEach(s => {
    tbody.innerHTML += `
      <tr>
        <td>${s.team}</td>
        <td>${s.points}</td>
        <td>${s.gf}</td>
        <td>${s.gc}</td>
        <td>${s.dg}</td>
      </tr>
    `;
  });
}
