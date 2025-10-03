// ======================
// Variables globales compartidas
// ======================
let equipos = [];
let fixture = [];
let currentMatchday = 0;
let standings = [];
let valorGlobalFinal = null;

function addTeam() {
  addTeamLiga();
}

function generateFixture() {
  generateFixtureLiga();
}

function startQuadrangular() {
  startCuadrangular();
}

function startFinal() {
  startFinalLogic();
}
