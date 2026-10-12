const display = document.getElementById('display');

// Fügt ein Zeichen zum Display hinzu
function appendValue(input) {
  display.value += input;
}

// Leert das gesamte Display
function clearDisplay() {
  display.value = '';
}

// Löscht das letzte Zeichen
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Berechnet das Ergebnis
function calculateResult() {
  try {
    // Vorsicht: eval() wertet den mathematischen Ausdruck direkt aus
    display.value = eval(display.value);
  } catch (error) {
    display.value = 'Fehler';
  }
}