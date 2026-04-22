const OPTION_GROUPS = {
  modes: ["Major", "Minor"],
  harmonyModes: ["Diatonic", "Non-diatonic"],
  keys: ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"],
  timeSignatures: ["4/4", "3/4", "6/8", "2/4", "12/8"],
  chordTypes: ["Triad", "7", "9", "11", "13"],
  sections: ["1", "2", "3"],
  forms: ["Linear", "Return"],
  tempoRanges: ["Slow", "Medium", "Fast"],
  barChoices: [4, 8, 12, 16, 24, 32, 48, 64],
  repeatChoices: [1, 2, 3, 4, 5, 6, 7, 8]
};

const TEMPO_BUCKETS = {
  Slow: [60, 84],
  Medium: [85, 112],
  Fast: [113, 148]
};

const TIME_SIGNATURE_META = {
  "4/4": { beats: 4, beatUnit: 4, compound: false, subdivisions: 2, meterGroup: "simple" },
  "3/4": { beats: 3, beatUnit: 4, compound: false, subdivisions: 1, meterGroup: "waltz" },
  "2/4": { beats: 2, beatUnit: 4, compound: false, subdivisions: 2, meterGroup: "march" },
  "6/8": { beats: 6, beatUnit: 8, compound: true, subdivisions: 2, meterGroup: "compound" },
  "12/8": { beats: 12, beatUnit: 8, compound: true, subdivisions: 2, meterGroup: "compound" }
};

const SECTION_LAYOUTS = {
  Linear: {
    1: ["A"],
    2: ["A", "B"],
    3: ["A", "B", "C"]
  },
  Return: {
    1: ["A"],
    2: ["A", "B", "A"],
    3: ["A", "B", "A", "C"]
  }
};

const RHYTHM_PATTERNS = {
  simple: {
    2: [[1, 1], [2], [0.5, 0.5, 1]],
    4: [[1, 1, 1, 1], [2, 2], [1, 1, 2], [2, 1, 1], [0.5, 0.5, 1, 1, 1], [1, 0.5, 0.5, 2]],
    8: [[2, 2, 2, 2], [1, 1, 2, 2, 1, 1], [1, 1, 1, 1, 2, 2], [2, 1, 1, 2, 1, 1], [1, 1, 1, 1, 1, 1, 2]]
  },
  march: {
    2: [[1, 1], [2], [0.5, 0.5, 1]],
    4: [[1, 1, 1, 1], [2, 2], [1, 1, 2], [2, 1, 1]],
    8: [[2, 2, 2, 2], [1, 1, 2, 2, 1, 1], [2, 1, 1, 2, 1, 1]]
  },
  waltz: {
    2: [[1, 1], [2]],
    4: [[1, 1, 1, 1], [2, 2], [1, 1, 2], [2, 1, 1]],
    8: [[2, 2, 2, 2], [1, 1, 2, 2, 1, 1], [1, 1, 1, 1, 2, 2]]
  },
  compound: {
    2: [[1, 1], [2], [0.5, 0.5, 1]],
    4: [[1, 1, 1, 1], [2, 2], [1, 1, 2], [2, 1, 1], [1, 0.5, 0.5, 2]],
    8: [[2, 2, 2, 2], [1, 1, 2, 2, 1, 1], [2, 1, 1, 2, 1, 1], [1, 1, 1, 1, 2, 2]]
  }
};

const DISPLAY_NAMES = {
  Major: "Major",
  Minor: "Minor",
  "Diatonic": "Diatonic",
  "Non-diatonic": "Non-diatonic"
};

const SCALE_DATA = {
  major: {
    C: ["C", "D", "E", "F", "G", "A", "B"],
    Db: ["Db", "Eb", "F", "Gb", "Ab", "Bb", "C"],
    D: ["D", "E", "F#", "G", "A", "B", "C#"],
    Eb: ["Eb", "F", "G", "Ab", "Bb", "C", "D"],
    E: ["E", "F#", "G#", "A", "B", "C#", "D#"],
    F: ["F", "G", "A", "Bb", "C", "D", "E"],
    Gb: ["Gb", "Ab", "Bb", "Cb", "Db", "Eb", "F"],
    G: ["G", "A", "B", "C", "D", "E", "F#"],
    Ab: ["Ab", "Bb", "C", "Db", "Eb", "F", "G"],
    A: ["A", "B", "C#", "D", "E", "F#", "G#"],
    Bb: ["Bb", "C", "D", "Eb", "F", "G", "A"],
    B: ["B", "C#", "D#", "E", "F#", "G#", "A#"]
  },
  minor: {
    C: ["C", "D", "Eb", "F", "G", "Ab", "Bb"],
    Db: ["Db", "Eb", "E", "Gb", "Ab", "A", "B"],
    D: ["D", "E", "F", "G", "A", "Bb", "C"],
    Eb: ["Eb", "F", "Gb", "Ab", "Bb", "Cb", "Db"],
    E: ["E", "F#", "G", "A", "B", "C", "D"],
    F: ["F", "G", "Ab", "Bb", "C", "Db", "Eb"],
    Gb: ["Gb", "Ab", "A", "Cb", "Db", "D", "E"],
    G: ["G", "A", "Bb", "C", "D", "Eb", "F"],
    Ab: ["Ab", "Bb", "Cb", "Db", "Eb", "Fb", "Gb"],
    A: ["A", "B", "C", "D", "E", "F", "G"],
    Bb: ["Bb", "C", "Db", "Eb", "F", "Gb", "Ab"],
    B: ["B", "C#", "D", "E", "F#", "G", "A"]
  }
};

const MAJOR_DIATONIC_QUALITIES = {
  Triad: { 1: "maj", 2: "min", 3: "min", 4: "maj", 5: "maj", 6: "min", 7: "dim" },
  "7": { 1: "maj7", 2: "min7", 3: "min7", 4: "maj7", 5: "7", 6: "min7", 7: "m7b5" },
  "9": { 1: "maj9", 2: "min9", 3: "min9", 4: "maj9", 5: "9", 6: "min9", 7: "m7b5" },
  "11": { 1: "maj9", 2: "min11", 3: "min11", 4: "maj9", 5: "11", 6: "min11", 7: "m7b5" },
  "13": { 1: "maj13", 2: "min11", 3: "min11", 4: "maj13", 5: "13", 6: "min13", 7: "m7b5" }
};

const MINOR_DIATONIC_QUALITIES = {
  Triad: { 1: "min", 2: "dim", 3: "maj", 4: "min", 5: "minorV", 6: "maj", 7: "maj" },
  "7": { 1: "min7", 2: "m7b5", 3: "maj7", 4: "min7", 5: "minorV7", 6: "maj7", 7: "7" },
  "9": { 1: "min9", 2: "m7b5", 3: "maj9", 4: "min9", 5: "minorV9", 6: "maj9", 7: "9" },
  "11": { 1: "min11", 2: "m7b5", 3: "maj9", 4: "min11", 5: "minorV11", 6: "maj9", 7: "11" },
  "13": { 1: "min13", 2: "m7b5", 3: "maj13", 4: "min11", 5: "minorV13", 6: "maj13", 7: "13" }
};

const PROGRESSION_LIBRARY = [
  {
    id: "maj-pop-lift",
    mode: "Major",
    harmonyMode: "Diatonic",
    family: "open",
    bars: [4, 8],
    sections: [[{ degree: 1 }, { degree: 5 }, { degree: 6 }, { degree: 4 }]]
  },
  {
    id: "maj-turnaround",
    mode: "Major",
    harmonyMode: "Diatonic",
    family: "turnaround",
    bars: [4, 8],
    sections: [[{ degree: 1 }, { degree: 6 }, { degree: 2 }, { degree: 5 }]]
  },
  {
    id: "maj-cadence",
    mode: "Major",
    harmonyMode: "Diatonic",
    family: "cadence",
    bars: [4],
    sections: [[{ degree: 2 }, { degree: 5 }, { degree: 1 }, { degree: 1 }]]
  },
  {
    id: "maj-ballad",
    mode: "Major",
    harmonyMode: "Diatonic",
    family: "lyric",
    bars: [8],
    sections: [[{ degree: 1 }, { degree: 3 }, { degree: 6 }, { degree: 4 }, { degree: 2 }, { degree: 5 }, { degree: 1 }, { degree: 5 }]]
  },
  {
    id: "maj-verse-flow",
    mode: "Major",
    harmonyMode: "Diatonic",
    family: "verse",
    bars: [8],
    sections: [[{ degree: 6 }, { degree: 4 }, { degree: 1 }, { degree: 5 }, { degree: 6 }, { degree: 4 }, { degree: 2 }, { degree: 5 }]]
  },
  {
    id: "maj-secondary-push",
    mode: "Major",
    harmonyMode: "Non-diatonic",
    family: "turnaround",
    bars: [4, 8],
    sections: [[{ degree: 1 }, { secondaryDominantOf: 2 }, { degree: 2 }, { degree: 5 }]]
  },
  {
    id: "maj-borrowed-backdoor",
    mode: "Major",
    harmonyMode: "Non-diatonic",
    family: "color",
    bars: [4],
    sections: [[{ degree: 1 }, { borrowed: "bVII" }, { degree: 4 }, { degree: 1 }]]
  },
  {
    id: "maj-lydian-lift",
    mode: "Major",
    harmonyMode: "Non-diatonic",
    family: "color",
    bars: [8],
    sections: [[{ degree: 1 }, { degree: 5 }, { degree: 6 }, { secondaryDominantOf: 2 }, { degree: 2 }, { degree: 5 }, { borrowed: "bVII" }, { degree: 1 }]]
  },
  {
    id: "min-natural-flow",
    mode: "Minor",
    harmonyMode: "Diatonic",
    family: "open",
    bars: [4, 8],
    sections: [[{ degree: 1 }, { degree: 7 }, { degree: 6 }, { degree: 7 }]]
  },
  {
    id: "min-cadence",
    mode: "Minor",
    harmonyMode: "Diatonic",
    family: "cadence",
    bars: [4],
    sections: [[{ degree: 2 }, { degree: 5, preferRaisedSeventh: true }, { degree: 1 }, { degree: 1 }]]
  },
  {
    id: "min-verse",
    mode: "Minor",
    harmonyMode: "Diatonic",
    family: "verse",
    bars: [8],
    sections: [[{ degree: 1 }, { degree: 6 }, { degree: 3 }, { degree: 7 }, { degree: 1 }, { degree: 4 }, { degree: 5 }, { degree: 1 }]]
  },
  {
    id: "min-harmonic-turn",
    mode: "Minor",
    harmonyMode: "Non-diatonic",
    family: "turnaround",
    bars: [4],
    sections: [[{ degree: 1 }, { secondaryDominantOf: 4 }, { degree: 4 }, { degree: 5, preferRaisedSeventh: true }]]
  },
  {
    id: "min-borrowed-rise",
    mode: "Minor",
    harmonyMode: "Non-diatonic",
    family: "color",
    bars: [8],
    sections: [[{ degree: 1 }, { borrowed: "bII" }, { degree: 5, preferRaisedSeventh: true }, { degree: 1 }, { degree: 6 }, { degree: 7 }, { degree: 5, preferRaisedSeventh: true }, { degree: 1 }]]
  }
];

const state = {
  exercise: null,
  displayMode: "symbols",
  metronomeMuted: false,
  transport: null,
  audioContext: null,
  currentEventIndex: -1
};

const dom = {
  settingsPanel: document.querySelector("#settings-panel"),
  gamePanel: document.querySelector("#game-panel"),
  settingsForm: document.querySelector("#settings-form"),
  validationMessage: document.querySelector("#validation-message"),
  summary: document.querySelector("#exercise-summary"),
  progressionLine: document.querySelector("#progression-line"),
  sectionFormText: document.querySelector("#section-form-text"),
  currentChord: document.querySelector("#current-chord"),
  currentDuration: document.querySelector("#current-duration"),
  nextChord: document.querySelector("#next-chord"),
  nextDuration: document.querySelector("#next-duration"),
  countDisplay: document.querySelector("#count-display"),
  transportStatus: document.querySelector("#transport-status"),
  barStatus: document.querySelector("#bar-status"),
  beatStatus: document.querySelector("#beat-status"),
  startPlayback: document.querySelector("#start-playback"),
  pausePlayback: document.querySelector("#pause-playback"),
  toggleMetronome: document.querySelector("#toggle-metronome"),
  toggleDisplay: document.querySelector("#toggle-display"),
  newExercise: document.querySelector("#new-exercise"),
  backToSettings: document.querySelector("#back-to-settings"),
  loadDemo: document.querySelector("#load-demo"),
  useExactTempo: document.querySelector("#use-exact-tempo"),
  exactBpm: document.querySelector("#exact-bpm"),
  minBars: document.querySelector("#min-bars"),
  maxBars: document.querySelector("#max-bars"),
  minRepeats: document.querySelector("#min-repeats"),
  maxRepeats: document.querySelector("#max-repeats")
};

init();

function init() {
  renderChipGroup("mode-options", "modes", OPTION_GROUPS.modes, ["Major"]);
  renderChipGroup("harmony-options", "harmonyModes", OPTION_GROUPS.harmonyModes, ["Diatonic"]);
  renderChipGroup("key-options", "keys", OPTION_GROUPS.keys, ["C", "F", "G"]);
  renderChipGroup("time-options", "timeSignatures", OPTION_GROUPS.timeSignatures, ["4/4"]);
  renderChipGroup("chord-type-options", "chordTypes", OPTION_GROUPS.chordTypes, ["Triad", "7"]);
  renderChipGroup("section-options", "sections", OPTION_GROUPS.sections, ["1", "2"]);
  renderChipGroup("form-options", "forms", OPTION_GROUPS.forms, ["Linear"]);
  renderChipGroup("tempo-options", "tempoRanges", OPTION_GROUPS.tempoRanges, ["Medium"]);

  OPTION_GROUPS.barChoices.forEach((bars) => {
    dom.minBars.add(new Option(`${bars} bars`, String(bars)));
    dom.maxBars.add(new Option(`${bars} bars`, String(bars)));
  });
  OPTION_GROUPS.repeatChoices.forEach((repeats) => {
    dom.minRepeats.add(new Option(`${repeats}`, String(repeats)));
    dom.maxRepeats.add(new Option(`${repeats}`, String(repeats)));
  });
  dom.minBars.value = "8";
  dom.maxBars.value = "16";
  dom.minRepeats.value = "2";
  dom.maxRepeats.value = "4";

  dom.settingsForm.addEventListener("submit", handleGenerateExercise);
  dom.startPlayback.addEventListener("click", startPlayback);
  dom.pausePlayback.addEventListener("click", togglePause);
  dom.toggleMetronome.addEventListener("click", toggleMetronomeMute);
  dom.toggleDisplay.addEventListener("click", toggleDisplayMode);
  dom.newExercise.addEventListener("click", regenerateExercise);
  dom.backToSettings.addEventListener("click", showSettings);
  dom.useExactTempo.addEventListener("change", handleExactTempoToggle);
  dom.loadDemo.addEventListener("click", loadSuggestedSetup);
  window.addEventListener("beforeunload", stopTransport);
  dom.exactBpm.disabled = true;
}

function renderChipGroup(containerId, name, options, defaults = []) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  options.forEach((option) => {
    const id = `${name}-${option.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
    const label = document.createElement("label");
    label.className = "chip";
    label.innerHTML = `
      <input type="checkbox" name="${name}" value="${option}" ${defaults.includes(option) ? "checked" : ""}>
      <span>${option}</span>
    `;
    label.querySelector("input").id = id;
    container.appendChild(label);
  });
}

function loadSuggestedSetup() {
  setCheckedValues("modes", ["Major", "Minor"]);
  setCheckedValues("harmonyModes", ["Diatonic", "Non-diatonic"]);
  setCheckedValues("keys", ["C", "D", "Eb", "F", "G", "A", "Bb"]);
  setCheckedValues("timeSignatures", ["4/4", "6/8"]);
  setCheckedValues("chordTypes", ["Triad", "7", "9"]);
  setCheckedValues("sections", ["1", "2", "3"]);
  setCheckedValues("forms", ["Linear", "Return"]);
  setCheckedValues("tempoRanges", ["Slow", "Medium", "Fast"]);
  dom.useExactTempo.checked = false;
  dom.exactBpm.value = "";
  dom.exactBpm.disabled = true;
  dom.minBars.value = "8";
  dom.maxBars.value = "24";
  dom.minRepeats.value = "2";
  dom.maxRepeats.value = "4";
}

function setCheckedValues(name, values) {
  document.querySelectorAll(`input[name="${name}"]`).forEach((input) => {
    input.checked = values.includes(input.value);
  });
}

function handleExactTempoToggle() {
  dom.exactBpm.disabled = !dom.useExactTempo.checked;
}

function handleGenerateExercise(event) {
  event.preventDefault();
  stopTransport();

  const settings = collectSettings();
  const validationError = validateSettings(settings);
  if (validationError) {
    dom.validationMessage.textContent = validationError;
    return;
  }

  dom.validationMessage.textContent = "";
  state.exercise = generateExercise(settings);
  state.displayMode = "symbols";
  renderExercisePreview();
  dom.settingsPanel.classList.add("hidden");
  dom.gamePanel.classList.remove("hidden");
}

function collectSettings() {
  return {
    modes: getCheckedValues("modes"),
    harmonyModes: getCheckedValues("harmonyModes"),
    keys: getCheckedValues("keys"),
    timeSignatures: getCheckedValues("timeSignatures"),
    chordTypes: getCheckedValues("chordTypes"),
    sections: getCheckedValues("sections").map(Number),
    forms: getCheckedValues("forms"),
    tempoRanges: getCheckedValues("tempoRanges"),
    useExactTempo: dom.useExactTempo.checked,
    exactBpm: Number(dom.exactBpm.value),
    minBars: Number(dom.minBars.value),
    maxBars: Number(dom.maxBars.value),
    minRepeats: Number(dom.minRepeats.value),
    maxRepeats: Number(dom.maxRepeats.value)
  };
}

function validateSettings(settings) {
  if (!settings.modes.length) return "Choose at least one mode.";
  if (!settings.harmonyModes.length) return "Choose at least one harmony setting.";
  if (!settings.keys.length) return "Choose at least one key.";
  if (!settings.timeSignatures.length) return "Choose at least one time signature.";
  if (!settings.chordTypes.length) return "Choose at least one chord type.";
  if (!settings.sections.length) return "Choose at least one section count.";
  if (!settings.forms.length) return "Choose at least one form.";
  if (settings.minBars > settings.maxBars) return "Minimum bars must be lower than or equal to maximum bars.";
  if (settings.minRepeats > settings.maxRepeats) return "Minimum repeats must be lower than or equal to maximum repeats.";
  if (settings.useExactTempo && (!settings.exactBpm || settings.exactBpm < 40 || settings.exactBpm > 240)) {
    return "Enter an exact BPM between 40 and 240.";
  }
  if (!settings.useExactTempo && !settings.tempoRanges.length) {
    return "Choose at least one tempo range or use an exact BPM.";
  }

  const maxChosenSections = Math.max(...settings.sections);
  const formAllowsReturn = settings.forms.includes("Return");
  const maxAppearances = formAllowsReturn ? (maxChosenSections === 1 ? 1 : maxChosenSections + 1) : maxChosenSections;
  const minPossibleBars = maxAppearances * 2 * settings.minRepeats;
  const maxPossibleBars = maxAppearances * 8 * settings.maxRepeats;

  if (settings.maxBars < minPossibleBars) {
    return `Increase total exercise length or lower minimum repeats. With these settings the shortest realistic form is about ${minPossibleBars} bars.`;
  }
  if (settings.minBars > maxPossibleBars) {
    return `Increase maximum repeats or lower minimum bars. With these settings the longest realistic form is about ${maxPossibleBars} bars.`;
  }
  return "";
}

function getCheckedValues(name) {
  return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function generateExercise(settings) {
  const mode = pick(settings.modes);
  const harmonyMode = pick(settings.harmonyModes);
  const key = pick(settings.keys);
  const timeSignature = pick(settings.timeSignatures);
  const form = pick(settings.forms);
  const sectionCount = pick(settings.sections);
  const tempo = settings.useExactTempo ? settings.exactBpm : pickTempo(settings.tempoRanges);
  const formSequence = SECTION_LAYOUTS[form][sectionCount];
  const totalBarsTarget = randomInt(settings.minBars, settings.maxBars);
  const sectionPlan = buildSectionPlan({
    mode,
    harmonyMode,
    timeSignature,
    formSequence,
    totalBarsTarget,
    minBars: settings.minBars,
    maxBars: settings.maxBars,
    minRepeats: settings.minRepeats,
    maxRepeats: settings.maxRepeats
  });
  const events = expandSectionPlan(sectionPlan, { mode, key, harmonyMode, timeSignature, chordTypes: settings.chordTypes });
  const chartSections = buildChartSections(sectionPlan);

  return {
    settings,
    mode,
    harmonyMode,
    key,
    timeSignature,
    tempo,
    totalBarsTarget,
    sectionPlan,
    form,
    formSequence,
    chartSections,
    events,
    totalBars: events.reduce((sum, event) => sum + event.durationBars, 0)
  };
}

function buildSectionPlan({ mode, harmonyMode, timeSignature, formSequence, totalBarsTarget, minBars, maxBars, minRepeats, maxRepeats }) {
  const uniqueSections = [...new Set(formSequence)];
  const phraseChoices = getPhraseBarChoices(timeSignature);
  const templates = selectTemplates(uniqueSections.length, mode, harmonyMode);
  let bestPlan = null;

  for (let attempt = 0; attempt < 220; attempt += 1) {
    const sectionSpecs = {};
    uniqueSections.forEach((sectionName, index) => {
      const template = templates[index % templates.length];
      const phraseBars = chooseCompatiblePhraseLength(template, phraseChoices);
      const appearances = formSequence.filter((name) => name === sectionName).length;
      const cappedMaxLoops = Math.max(1, Math.floor(maxBars / (phraseBars * appearances)));
      const availableLoops = OPTION_GROUPS.repeatChoices.filter((value) => value >= minRepeats && value <= Math.min(maxRepeats, cappedMaxLoops));
      const loopPool = availableLoops.length ? availableLoops : [Math.max(1, Math.min(cappedMaxLoops, maxRepeats))];
      sectionSpecs[sectionName] = {
        label: sectionName,
        phraseBars,
        loops: pick(loopPool),
        template
      };
    });

    const totalBars = formSequence.reduce((sum, sectionName) => {
      const section = sectionSpecs[sectionName];
      return sum + section.phraseBars * section.loops;
    }, 0);

    const inRange = totalBars >= minBars && totalBars <= maxBars;
    const score = inRange ? Math.abs(totalBarsTarget - totalBars) : Math.abs(totalBarsTarget - totalBars) + 1000;
    if (!bestPlan || score < bestPlan.score) {
      bestPlan = { score, totalBars, sectionSpecs };
    }

    if (inRange && Math.abs(totalBarsTarget - totalBars) <= 2) {
      break;
    }
  }

  const sectionSpecs = bestPlan.sectionSpecs;
  return formSequence.map((sectionName, index) => ({
    ...sectionSpecs[sectionName],
    appearanceIndex: index
  }));
}

function getPhraseBarChoices(timeSignature) {
  if (timeSignature === "3/4") return [2, 4, 8];
  return [2, 4, 8];
}

function selectTemplates(count, mode, harmonyMode) {
  const filtered = PROGRESSION_LIBRARY.filter((template) => {
    if (template.mode !== mode) return false;
    if (harmonyMode === "Diatonic") return template.harmonyMode === "Diatonic";
    return true;
  });

  const shuffled = shuffle([...filtered]);
  return shuffled.slice(0, Math.max(count, 1));
}

function chooseCompatiblePhraseLength(template, phraseChoices) {
  const available = phraseChoices.filter((bars) => template.bars.includes(bars));
  return pick(available.length ? available : template.bars);
}

function expandSectionPlan(sectionPlan, context) {
  const events = [];
  let runningBar = 1;
  sectionPlan.forEach((section) => {
    const phraseEvents = buildPhrase(section.template, section.phraseBars, context, {
      sectionLabel: section.label
    });
    section.phraseEvents = phraseEvents;
    for (let loop = 0; loop < section.loops; loop += 1) {
      phraseEvents.forEach((event) => {
        const clonedEvent = {
          ...event,
          barStart: runningBar,
          loopIndex: loop,
          phraseEventIndex: event.phraseEventIndex
        };
        runningBar += event.durationBars;
        events.push(clonedEvent);
      });
    }
  });

  events.forEach((event, index) => {
    event.index = index;
    event.displayToken = `${event.sectionLabel}${index + 1}`;
  });

  return events;
}

function buildPhrase(template, phraseBars, context, { sectionLabel }) {
  const durations = buildDurationPattern(phraseBars, context.timeSignature);
  const progression = stretchProgressionToChordCount(template.sections[0], durations.length);
  return progression.map((entry, index) => {
    const chordType = chooseChordTypeForEntry(entry, context.chordTypes);
    const rendered = renderChord(entry, { ...context, chordType });
    return {
      sectionLabel,
      durationBars: durations[index],
      durationText: formatDuration(durations[index]),
      symbol: rendered.symbol,
      roman: rendered.roman,
      barSpanLabel: formatBarSpan(durations[index]),
      metadata: rendered.metadata,
      phraseEventIndex: index
    };
  });
}

function stretchProgressionToChordCount(entries, targetCount) {
  if (entries.length === targetCount) return [...entries];
  if (entries.length > targetCount) return entries.slice(0, targetCount);

  const stretched = [];
  while (stretched.length < targetCount) {
    entries.forEach((entry) => {
      if (stretched.length < targetCount) {
        stretched.push(entry);
      }
    });
  }
  return stretched;
}

function buildDurationPattern(phraseBars, timeSignature) {
  const meta = TIME_SIGNATURE_META[timeSignature];
  const patterns = RHYTHM_PATTERNS[meta.meterGroup][phraseBars] || RHYTHM_PATTERNS.simple[phraseBars];
  return [...pick(patterns)];
}

function chooseChordTypeForEntry(entry, chordTypes) {
  const weighted = [];
  chordTypes.forEach((type) => {
    if (type === "Triad") weighted.push(type, type, type);
    else if (type === "7") weighted.push(type, type);
    else weighted.push(type);
  });

  if (entry.secondaryDominantOf) {
    const preferred = chordTypes.find((type) => type !== "Triad");
    return preferred || "7";
  }
  return pick(weighted);
}

function renderChord(entry, context) {
  if (entry.borrowed) {
    return renderBorrowedChord(entry, context);
  }
  if (entry.secondaryDominantOf) {
    return renderSecondaryDominant(entry, context);
  }

  return renderDiatonicChord(entry, context);
}

function renderDiatonicChord(entry, context) {
  const scale = SCALE_DATA[context.mode.toLowerCase()][context.key];
  const degree = entry.degree;
  const root = scale[degree - 1];
  const chordType = context.chordType;
  const useRaisedSeventh = context.mode === "Minor" && degree === 5 && (entry.preferRaisedSeventh || Math.random() > 0.45);
  const qualityMap = context.mode === "Major" ? MAJOR_DIATONIC_QUALITIES : MINOR_DIATONIC_QUALITIES;
  let quality = qualityMap[chordType][degree];

  if (quality && quality.startsWith("minorV")) {
    quality = useRaisedSeventh ? chordType === "Triad" ? "maj" : chordType : chordType === "Triad" ? "min" : `min${chordType}`;
  }

  const symbol = buildChordSymbol(root, quality);
  const romanBase = buildRomanBase(degree, context.mode);
  const roman = applyRomanQuality(romanBase, quality, { degree, mode: context.mode, secondary: false });

  return { symbol, roman, metadata: { degree, quality } };
}

function renderBorrowedChord(entry, context) {
  const borrowedMap = context.mode === "Major"
    ? {
        bVII: { offset: -2, quality: context.chordType === "Triad" ? "maj" : "7", roman: "bVII" },
        iv: { offset: 3, quality: context.chordType === "Triad" ? "min" : "min7", roman: "iv" }
      }
    : {
        bII: { offset: 1, quality: context.chordType === "Triad" ? "maj" : "maj7", roman: "bII" },
        bVI: { offset: 8, quality: context.chordType === "Triad" ? "maj" : "maj7", roman: "bVI" }
      };

  const details = borrowedMap[entry.borrowed];
  const root = transposeNote(context.key, details.offset, prefersFlats(context.key));
  const symbol = buildChordSymbol(root, adaptQualityToChordType(details.quality, context.chordType));
  const roman = applyRomanQuality(details.roman, adaptQualityToChordType(details.quality, context.chordType), { secondary: false });
  return { symbol, roman, metadata: { borrowed: entry.borrowed } };
}

function renderSecondaryDominant(entry, context) {
  const scale = SCALE_DATA[context.mode.toLowerCase()][context.key];
  const targetRoot = scale[entry.secondaryDominantOf - 1];
  const dominantRoot = transposeNote(targetRoot, 7, prefersFlats(targetRoot));
  const quality = context.chordType === "Triad" ? "maj" : context.chordType === "13" ? "13" : context.chordType === "11" ? "11" : context.chordType === "9" ? "9" : "7";
  const symbol = buildChordSymbol(dominantRoot, quality);
  const roman = `V${quality === "maj" ? "" : quality === "7" ? "7" : quality}/${buildRomanBase(entry.secondaryDominantOf, context.mode)}`;
  return { symbol, roman, metadata: { secondaryDominantOf: entry.secondaryDominantOf } };
}

function adaptQualityToChordType(baseQuality, chordType) {
  if (chordType === "Triad") {
    if (baseQuality.includes("min")) return "min";
    if (baseQuality.includes("dim")) return "dim";
    return "maj";
  }
  if (baseQuality === "7" || baseQuality === "maj7" || baseQuality === "min7") return chordType === "7" ? baseQuality : baseQuality.replace("7", chordType);
  return baseQuality;
}

function buildChordSymbol(root, quality) {
  switch (quality) {
    case "maj": return root;
    case "min": return `${root}m`;
    case "dim": return `${root}dim`;
    case "maj7": return `${root}maj7`;
    case "min7": return `${root}m7`;
    case "7": return `${root}7`;
    case "9": return `${root}9`;
    case "11": return `${root}11`;
    case "13": return `${root}13`;
    case "maj9": return `${root}maj9`;
    case "maj13": return `${root}maj13`;
    case "min9": return `${root}m9`;
    case "min11": return `${root}m11`;
    case "min13": return `${root}m13`;
    case "m7b5": return `${root}m7b5`;
    default: return `${root}${quality ? quality.replace("min", "m") : ""}`;
  }
}

function buildRomanBase(degree, mode) {
  const base = ["I", "II", "III", "IV", "V", "VI", "VII"][degree - 1];
  if (mode === "Major") return base;
  const minorMap = {
    1: "i",
    2: "ii",
    3: "III",
    4: "iv",
    5: "v",
    6: "VI",
    7: "VII"
  };
  return minorMap[degree];
}

function applyRomanQuality(romanBase, quality, { degree, mode }) {
  let roman = romanBase;
  if (quality === "min" || quality.startsWith("min")) roman = romanBase.toLowerCase();
  if (quality === "dim" || quality === "m7b5") roman = `${romanBase.toLowerCase()}o`;
  if (quality === "maj7") return `${roman}maj7`;
  if (quality === "maj9") return `${roman}maj9`;
  if (quality === "maj13") return `${roman}maj13`;
  if (quality === "min7") return `${roman.toLowerCase()}7`;
  if (quality === "min9") return `${roman.toLowerCase()}9`;
  if (quality === "min11") return `${roman.toLowerCase()}11`;
  if (quality === "min13") return `${roman.toLowerCase()}13`;
  if (quality === "7") return `${roman}7`;
  if (quality === "9") return `${roman}9`;
  if (quality === "11") return `${roman}11`;
  if (quality === "13") return `${roman}13`;
  if (quality === "m7b5") return `${roman.toLowerCase()}7b5`;
  if (mode === "Minor" && degree === 7 && !quality.startsWith("min")) return roman.toUpperCase();
  return roman;
}

function formatBarSpan(durationBars) {
  return formatDuration(durationBars);
}

function formatDuration(durationBars) {
  if (durationBars === 0.5) return "1/2 bar";
  if (durationBars === 1) return "1 bar";
  return `${durationBars} bars`;
}

function buildChartSections(sectionPlan) {
  const seen = new Set();
  return sectionPlan
    .filter((section) => {
      if (seen.has(section.label)) return false;
      seen.add(section.label);
      return true;
    })
    .map((section) => ({
      label: section.label,
      loops: section.loops,
      phraseBars: section.phraseBars,
      bars: mapPhraseEventsToBars(section.phraseEvents, section.phraseBars)
    }));
}

function mapPhraseEventsToBars(phraseEvents, phraseBars) {
  const bars = Array.from({ length: phraseBars }, (_, index) => ({
    barNumber: index + 1,
    segments: []
  }));

  let cursor = 0;
  phraseEvents.forEach((event) => {
    let remaining = event.durationBars;
    let segmentStart = cursor;
    while (remaining > 0.0001) {
      const barIndex = Math.floor(segmentStart);
      const usedInBar = segmentStart - barIndex;
      const available = 1 - usedInBar;
      const slice = Math.min(remaining, available);
      bars[barIndex]?.segments.push({
        phraseEventIndex: event.phraseEventIndex,
        symbol: event.symbol,
        roman: event.roman,
        durationBars: slice,
        durationText: formatDuration(slice),
        continues: remaining > slice || usedInBar > 0
      });
      segmentStart += slice;
      remaining -= slice;
    }
    cursor += event.durationBars;
  });

  return bars;
}

function renderExercisePreview() {
  const exercise = state.exercise;
  const sectionDescriptions = summarizeSections(exercise.sectionPlan);
  dom.summary.innerHTML = `
    <div class="summary-grid">
      <div class="summary-pill"><strong>Mode</strong>${exercise.mode}</div>
      <div class="summary-pill"><strong>Key</strong>${exercise.key} ${exercise.mode}</div>
      <div class="summary-pill"><strong>Time</strong>${exercise.timeSignature}</div>
      <div class="summary-pill"><strong>Tempo</strong>${exercise.tempo} BPM</div>
      <div class="summary-pill"><strong>Harmony</strong>${DISPLAY_NAMES[exercise.harmonyMode]}</div>
      <div class="summary-pill"><strong>Total Bars</strong>${exercise.totalBars}</div>
    </div>
    <div class="summary-pill"><strong>Form</strong>${exercise.formSequence.join(" - ")}</div>
    <div class="summary-pill"><strong>Sections</strong>${sectionDescriptions}</div>
  `;

  dom.sectionFormText.textContent = `${exercise.form} form | ${exercise.totalBars} bars`;
  dom.transportStatus.textContent = "Ready";
  dom.barStatus.textContent = "-";
  dom.beatStatus.textContent = "-";
  dom.countDisplay.textContent = "Press Start";
  state.currentEventIndex = -1;
  dom.currentChord.textContent = exercise.events[0]?.symbol || "-";
  dom.currentDuration.textContent = exercise.events[0]?.durationText || "-";
  dom.nextChord.textContent = exercise.events[1]?.symbol || "-";
  dom.nextDuration.textContent = exercise.events[1]?.durationText || "-";
  dom.toggleDisplay.textContent = "Show Roman Numerals";
  dom.pausePlayback.textContent = "Pause";
  dom.pausePlayback.disabled = true;
  dom.toggleMetronome.disabled = true;
  dom.toggleMetronome.textContent = state.metronomeMuted ? "Unmute Metronome" : "Mute Metronome";
  renderProgressionChart();
}

function summarizeSections(sectionPlan) {
  const unique = {};
  sectionPlan.forEach((section) => {
    if (!unique[section.label]) {
      unique[section.label] = `${section.label}: ${section.phraseBars} bars x ${section.loops}`;
    }
  });
  return Object.values(unique).join(" | ");
}

function renderProgressionChart(activeIndex = -1) {
  dom.progressionLine.innerHTML = "";
  state.exercise.chartSections.forEach((section) => {
    const block = document.createElement("div");
    block.className = "section-block";

    const label = document.createElement("div");
    label.className = "section-label";
    label.innerHTML = `
      <span class="label-small">Section</span>
      <span class="label-large">${section.label}</span>
      <span class="label-small">${section.phraseBars} bars | x${section.loops}</span>
    `;

    const chart = document.createElement("div");
    chart.className = "section-chart";
    const row = document.createElement("div");
    row.className = "chart-row";

    section.bars.forEach((bar) => {
      const barBox = document.createElement("div");
      const barIsActive = bar.segments.some((segment) => isSegmentActive(section.label, segment.phraseEventIndex, activeIndex));
      barBox.className = `bar-box ${barIsActive ? "active" : ""}`.trim();
      barBox.innerHTML = `
        <div class="bar-header">
          <span>Bar ${bar.barNumber}</span>
          <span>${bar.segments.length > 1 ? "Split" : "Hold"}</span>
        </div>
      `;

      const chordRow = document.createElement("div");
      chordRow.className = "bar-chords";
      bar.segments.forEach((segment) => {
        const chord = document.createElement("div");
        const isActive = isSegmentActive(section.label, segment.phraseEventIndex, activeIndex);
        chord.className = `bar-chord ${isActive ? "active" : ""}`.trim();
        chord.innerHTML = `
          <span class="bar-chord-symbol">${state.displayMode === "symbols" ? segment.symbol : segment.roman}</span>
          <span class="bar-chord-duration">${segment.durationText}</span>
          ${segment.continues ? '<span class="bar-chord-spill">continues</span>' : ""}
        `;
        chordRow.appendChild(chord);
      });

      barBox.appendChild(chordRow);
      row.appendChild(barBox);
    });

    chart.appendChild(row);
    block.appendChild(label);
    block.appendChild(chart);
    dom.progressionLine.appendChild(block);
  });
}

function isSegmentActive(sectionLabel, phraseEventIndex, activeIndex) {
  if (activeIndex < 0) return false;
  const activeEvent = state.exercise.events[activeIndex];
  if (!activeEvent) return false;
  return activeEvent.sectionLabel === sectionLabel && activeEvent.phraseEventIndex === phraseEventIndex;
}

function showSettings() {
  stopTransport();
  dom.gamePanel.classList.add("hidden");
  dom.settingsPanel.classList.remove("hidden");
}

function regenerateExercise() {
  const settings = collectSettings();
  const validationError = validateSettings(settings);
  if (validationError) {
    dom.validationMessage.textContent = validationError;
    showSettings();
    return;
  }
  state.exercise = generateExercise(settings);
  renderExercisePreview();
}

async function startPlayback() {
  if (!state.exercise) return;
  if (state.transport?.isRunning) return;

  state.audioContext = state.audioContext || new (window.AudioContext || window.webkitAudioContext)();
  if (state.audioContext.state === "suspended") {
    await state.audioContext.resume();
  }

  const transport = createTransport(state.exercise);
  state.transport = transport;
  dom.startPlayback.disabled = true;
  dom.pausePlayback.disabled = false;
  dom.toggleMetronome.disabled = false;
  dom.transportStatus.textContent = "Count-in";
  transport.start();
}

function createTransport(exercise) {
  const meta = TIME_SIGNATURE_META[exercise.timeSignature];
  const secondsPerBeat = 60 / exercise.tempo;
  const countInBeats = meta.beats * 2;
  const beatTimeline = [];
  let barCounter = 1;

  exercise.events.forEach((event, index) => {
    const totalBeats = Math.round(event.durationBars * meta.beats);
    for (let beat = 1; beat <= totalBeats; beat += 1) {
      beatTimeline.push({
        phase: "exercise",
        eventIndex: index,
        beatInEvent: beat,
        totalBeatsInEvent: totalBeats,
        bar: barCounter,
        beat: ((beat - 1) % meta.beats) + 1
      });
      if (beat % meta.beats === 0) {
        barCounter += 1;
      }
    }
  });

  let beatPointer = 0;
  let countInPointer = 0;
  let timerId = null;
  let isPaused = false;

  function tick() {
    if (countInPointer < countInBeats) {
      const beatNumber = (countInPointer % meta.beats) + 1;
      const countBar = Math.floor(countInPointer / meta.beats) + 1;
      state.currentEventIndex = -1;
      dom.transportStatus.textContent = "Count-in";
      dom.countDisplay.textContent = `${beatNumber}`;
      dom.barStatus.textContent = `${countBar} / 2`;
      dom.beatStatus.textContent = `${beatNumber}`;
      playMetronome({ isDownbeat: beatNumber === 1, meta, phase: "count-in" });
      countInPointer += 1;
      scheduleNext();
      return;
    }

    const moment = beatTimeline[beatPointer];
    if (!moment) {
      stopTransport();
      dom.transportStatus.textContent = "Finished";
      state.currentEventIndex = -1;
      dom.countDisplay.textContent = "Done";
      dom.barStatus.textContent = `${exercise.totalBars}`;
      dom.beatStatus.textContent = `${meta.beats}`;
      return;
    }

    const currentEvent = exercise.events[moment.eventIndex];
    const nextEvent = exercise.events[moment.eventIndex + 1];
    state.currentEventIndex = moment.eventIndex;
    dom.transportStatus.textContent = "Playing";
    dom.countDisplay.textContent = `${moment.beat}`;
    dom.barStatus.textContent = `${moment.bar}`;
    dom.beatStatus.textContent = `${moment.beat}`;
    dom.currentChord.textContent = state.displayMode === "symbols" ? currentEvent.symbol : currentEvent.roman;
    dom.currentDuration.textContent = currentEvent.durationText;
    dom.nextChord.textContent = nextEvent ? (state.displayMode === "symbols" ? nextEvent.symbol : nextEvent.roman) : "End";
    dom.nextDuration.textContent = nextEvent ? nextEvent.durationText : "-";
    renderProgressionChart(moment.eventIndex);
    playMetronome({ isDownbeat: moment.beat === 1, meta, phase: "playback" });
    beatPointer += 1;
    scheduleNext();
  }

  function scheduleNext() {
    timerId = window.setTimeout(tick, secondsPerBeat * 1000);
  }

  return {
    isRunning: true,
    start() {
      tick();
    },
    stop() {
      window.clearTimeout(timerId);
      this.isRunning = false;
    },
    togglePause() {
      if (!this.isRunning) return;
      if (isPaused) {
        isPaused = false;
        dom.transportStatus.textContent = countInPointer < countInBeats ? "Count-in" : "Playing";
        scheduleNext();
      } else {
        isPaused = true;
        window.clearTimeout(timerId);
        dom.transportStatus.textContent = "Paused";
      }
      return isPaused;
    }
  };
}

function togglePause() {
  if (!state.transport) return;
  const paused = state.transport.togglePause();
  dom.pausePlayback.textContent = paused ? "Resume" : "Pause";
}

function stopTransport() {
  if (state.transport) {
    state.transport.stop();
    state.transport = null;
  }
  state.currentEventIndex = -1;
  dom.startPlayback.disabled = false;
  dom.pausePlayback.disabled = true;
  dom.toggleMetronome.disabled = true;
}

function toggleMetronomeMute() {
  state.metronomeMuted = !state.metronomeMuted;
  dom.toggleMetronome.textContent = state.metronomeMuted ? "Unmute Metronome" : "Mute Metronome";
}

function toggleDisplayMode() {
  state.displayMode = state.displayMode === "symbols" ? "roman" : "symbols";
  dom.toggleDisplay.textContent = state.displayMode === "symbols" ? "Show Roman Numerals" : "Show Chord Symbols";

  if (!state.exercise) return;
  const fallbackIndex = state.currentEventIndex >= 0 ? state.currentEventIndex : 0;
  const currentEvent = state.exercise.events[fallbackIndex];
  const nextEvent = state.exercise.events[fallbackIndex + 1];
  dom.currentChord.textContent = currentEvent ? (state.displayMode === "symbols" ? currentEvent.symbol : currentEvent.roman) : "-";
  dom.currentDuration.textContent = currentEvent ? currentEvent.durationText : "-";
  dom.nextChord.textContent = nextEvent ? (state.displayMode === "symbols" ? nextEvent.symbol : nextEvent.roman) : "End";
  dom.nextDuration.textContent = nextEvent ? nextEvent.durationText : "-";
  renderProgressionChart(fallbackIndex);
}

function playMetronome({ isDownbeat, meta, phase }) {
  if (state.metronomeMuted || !state.audioContext) return;
  const ctx = state.audioContext;
  if (phase === "count-in") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.value = isDownbeat ? (meta.compound ? 1320 : 1180) : 860;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(isDownbeat ? 0.11 : 0.07, ctx.currentTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.075);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
    return;
  }

  const bodyOsc = ctx.createOscillator();
  const clickOsc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  bodyOsc.type = "sine";
  clickOsc.type = "triangle";
  filter.type = "lowpass";
  filter.frequency.value = isDownbeat ? 1200 : 900;
  bodyOsc.frequency.value = isDownbeat ? 180 : 145;
  clickOsc.frequency.value = isDownbeat ? 520 : 400;

  gain.gain.setValueAtTime(0.0001, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(isDownbeat ? 0.09 : 0.055, ctx.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);

  bodyOsc.connect(filter);
  clickOsc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  bodyOsc.start();
  clickOsc.start();
  bodyOsc.stop(ctx.currentTime + 0.13);
  clickOsc.stop(ctx.currentTime + 0.1);
}

function pickTempo(tempoRanges) {
  const rangeName = pick(tempoRanges);
  const [min, max] = TEMPO_BUCKETS[rangeName];
  return randomInt(min, max);
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function prefersFlats(note) {
  return note.includes("b") || ["F", "Bb", "Eb", "Ab", "Db", "Gb"].includes(note);
}

function transposeNote(note, semitones, useFlats = false) {
  const sharpNotes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
  const flatNotes = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
  const source = note.includes("b") ? flatNotes : sharpNotes;
  let index = source.indexOf(note);
  if (index === -1) {
    index = sharpNotes.indexOf(note);
  }
  const targetNotes = useFlats ? flatNotes : sharpNotes;
  return targetNotes[(index + semitones + 120) % 12];
}
