const form = document.getElementById('app-form');
const codeForm = document.getElementById('code-form');
const result = document.getElementById('result');
const secret = document.getElementById('secret');
const secretText = document.getElementById('secret-text');
const revealBtn = document.getElementById('reveal-btn');

const codes = {
  'PARTASITI': 'A NAME CAN HOLD A WARNING',
  'ITISAPTRAP': 'A WARNING BURIED IN THE NAME',
  'ISAIAH': 'HE SEES BEYOND THE SCREEN',
  'VIRTUAL': 'THE OBSERVER IS NOT IN THE ROOM',
  'SHINKU': 'EMOTIONS HELD BY THE SYSTEM',
};

const hiddenQuestions = [
  'Which name was whispered before the dorm lights went out?',
  'What phrase echoed through the lab after the rain?',
  'Where did the watcher trace the missing student?',
  'What hidden warning can be found inside the college name?',
];

let hiddenRevealed = false;
const originalText = new WeakMap();

function showResult(message, type = 'info') {
  result.textContent = message;
  result.style.borderColor = type === 'danger' ? 'rgba(248, 113, 113, 0.35)' : 'rgba(37, 99, 235, 0.35)';
  result.classList.remove('hidden');
}

function showSecret(message) {
  secretText.textContent = message;
  secret.classList.remove('hidden');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const question4 = (formData.get('question4') || '').trim().toLowerCase();
  const question2 = (formData.get('question2') || '').trim().toLowerCase();

  const suspicious = ['remember', 'them', 'missing', 'kidnapped', 'trap'];
  const hasSuspicion = suspicious.some((term) => question4.includes(term) || question2.includes(term));

  if (hasSuspicion) {
    showResult('Admissions note: Your application has been flagged for special review.', 'danger');
  } else {
    showResult('Your application has been received and is under review. The Admissions Office will contact you soon.');
  }
});

if (codeForm) {
  codeForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const hidden = document.getElementById('secret-code').value.trim().toUpperCase();

    if (!hidden) {
      showSecret('Enter a verification code to check.');
      return;
    }

    if (codes[hidden]) {
      showSecret(`Verification accepted. Status: "${codes[hidden]}".`);
    } else {
      showSecret('Verification code not recognized. Please submit the correct passcode if instructed.');
    }
  });
}

if (revealBtn) {
  revealBtn.addEventListener('click', () => {
    if (hiddenRevealed) {
      showResult('Clarification request already processed. Please wait for Admissions correspondence.');
      return;
    }

    hiddenRevealed = true;
    const randomQuestion = hiddenQuestions[Math.floor(Math.random() * hiddenQuestions.length)];
    showResult(`Admissions query: ${randomQuestion}`);
  });
}

function getTextNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  const nodes = [];
  while (walker.nextNode()) {
    nodes.push(walker.currentNode);
  }
  return nodes;
}

function reverseRandomWord(node) {
  const original = originalText.get(node) || node.nodeValue;
  const words = original.split(/(\s+)/);
  const candidateIndexes = words
    .map((word, index) => ({ word, index }))
    .filter(item => item.word.trim().length > 3 && !/\s+/.test(item.word));

  if (!candidateIndexes.length) return;
  const randomEntry = candidateIndexes[Math.floor(Math.random() * candidateIndexes.length)];
  words[randomEntry.index] = randomEntry.word.split('').reverse().join('');
  node.nodeValue = words.join('');

  setTimeout(() => {
    node.nodeValue = originalText.get(node) || original;
  }, 5000);
}

function scheduleGlitch() {
  const root = document.querySelector('.card');
  if (!root) return;

  const nodes = getTextNodes(root).filter(node => node.nodeValue.trim().length > 10);
  nodes.forEach(node => {
    if (!originalText.has(node)) {
      originalText.set(node, node.nodeValue);
    }
  });

  const glitch = () => {
    const node = nodes[Math.floor(Math.random() * nodes.length)];
    if (node) reverseRandomWord(node);
    const delay = Math.floor(Math.random() * 60000) + 30000;
    setTimeout(glitch, delay);
  };

  setTimeout(glitch, 15000);
}

scheduleGlitch();

// .sdrawkcab daer nac eman loohcS eht
