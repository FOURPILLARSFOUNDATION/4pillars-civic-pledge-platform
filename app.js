const state = {
  amount: Number(localStorage.getItem('civic-pledge-demo-amount')) || 50,
  recorded: localStorage.getItem('civic-pledge-demo-recorded') === 'true',
  verified: localStorage.getItem('civic-pledge-demo-verified') === 'true',
  checked: localStorage.getItem('civic-pledge-demo-checked') === 'true'
};

const amountLabel = document.querySelector('#demo-amount');
const recordButton = document.querySelector('#record-pledge');
const termsCheck = document.querySelector('#terms-check');
const triggerToggle = document.querySelector('#trigger-toggle');
const conditionStatus = document.querySelector('#condition-status');
const runCheck = document.querySelector('#run-check');
const outcome = document.querySelector('#outcome');
const outcomeCopy = document.querySelector('#outcome-copy');
const metRoute = document.querySelector('#met-route');
const unmetRoute = document.querySelector('#unmet-route');
const eventLog = document.querySelector('#event-log');

function save() {
  localStorage.setItem('civic-pledge-demo-amount', String(state.amount));
  localStorage.setItem('civic-pledge-demo-recorded', String(state.recorded));
  localStorage.setItem('civic-pledge-demo-verified', String(state.verified));
  localStorage.setItem('civic-pledge-demo-checked', String(state.checked));
}

function addLog(title, detail, number) {
  const item = document.createElement('li');
  item.innerHTML = `<span class="log-icon">${number}</span><div><strong>${title}</strong><small>${detail}</small></div><time>Demo</time>`;
  eventLog.append(item);
}

function syncToggle() {
  triggerToggle.classList.toggle('is-on', state.verified);
  triggerToggle.setAttribute('aria-pressed', String(state.verified));
  triggerToggle.querySelector('b').textContent = state.verified ? 'Verified' : 'Not verified';
}

function syncPledge() {
  amountLabel.textContent = `$${state.amount}`;
  document.querySelectorAll('.amount').forEach((button) => {
    button.classList.toggle('active', Number(button.dataset.amount) === state.amount);
  });
}

function syncOutcome() {
  conditionStatus.className = 'status';
  outcome.className = 'outcome';

  if (!state.checked) {
    conditionStatus.classList.add('pending');
    conditionStatus.textContent = 'Awaiting check';
    outcome.innerHTML = '<span class="outcome-dot"></span><strong>Awaiting independent verification</strong>';
    outcomeCopy.textContent = 'No real funds exist in this prototype. A live system would require a disclosed deadline, compliant refund/default route, and authorized treasurer review.';
    metRoute.textContent = 'Pending required legal review';
    unmetRoute.textContent = 'Refund/default path disclosed before collection';
    return;
  }

  if (state.verified) {
    conditionStatus.classList.add('verified');
    conditionStatus.textContent = 'Condition verified';
    outcome.classList.add('verified');
    outcome.innerHTML = '<span class="outcome-dot"></span><strong>Condition verified in this simulation</strong>';
    outcomeCopy.textContent = 'The prototype records that an independent public source confirmed the stated condition. In a real system, no disbursement could occur without registered committee controls, treasurer review, source screening, and legal approval.';
    metRoute.textContent = 'Authorized route only after compliance review';
    unmetRoute.textContent = 'Not applicable in this simulated outcome';
  } else {
    conditionStatus.classList.add('unmet');
    conditionStatus.textContent = 'Condition not met';
    outcome.classList.add('unmet');
    outcome.innerHTML = '<span class="outcome-dot"></span><strong>Condition not met in this simulation</strong>';
    outcomeCopy.textContent = 'The prototype records the disclosed fallback. In a real system, a lawful refund or pre-disclosed default route would be reviewed and actioned only by the authorized compliance team.';
    metRoute.textContent = 'Not applicable in this simulated outcome';
    unmetRoute.textContent = 'Authorized refund/default review required';
  }
}

document.querySelectorAll('.amount').forEach((button) => {
  button.addEventListener('click', () => {
    state.amount = Number(button.dataset.amount);
    syncPledge();
    save();
  });
});

termsCheck.addEventListener('change', () => {
  recordButton.disabled = !termsCheck.checked;
});

recordButton.addEventListener('click', () => {
  state.recorded = true;
  save();
  recordButton.textContent = 'Demo pledge recorded';
  recordButton.disabled = true;
  addLog('Demo intent recorded', `Simulated $${state.amount} selected locally. No identity, payment method, or financial account was requested.`, 3);
});

triggerToggle.addEventListener('click', () => {
  state.verified = !state.verified;
  state.checked = false;
  syncToggle();
  syncOutcome();
  save();
});

runCheck.addEventListener('click', () => {
  state.checked = true;
  syncOutcome();
  save();
  addLog(
    state.verified ? 'Condition verified in simulation' : 'Condition not met in simulation',
    state.verified
      ? 'The independent-record demonstration returned a positive result. No money moves.'
      : 'The demonstration returned a negative result. The pre-disclosed fallback remains visible; no money moves.',
    eventLog.children.length + 1
  );
  runCheck.textContent = 'Verification recorded';
});

document.querySelector('#reset-demo').addEventListener('click', () => {
  Object.keys(localStorage).filter((key) => key.startsWith('civic-pledge-demo-')).forEach((key) => localStorage.removeItem(key));
  window.location.reload();
});

syncPledge();
syncToggle();
syncOutcome();
if (state.recorded) {
  recordButton.textContent = 'Demo pledge recorded';
  recordButton.disabled = true;
  addLog('Demo intent retained locally', `A simulated $${state.amount} value was previously selected in this browser.`, 3);
}
if (state.checked) {
  addLog(state.verified ? 'Verification retained locally' : 'Fallback state retained locally', 'This browser retained a demonstration state. No external data or funds were involved.', eventLog.children.length + 1);
  runCheck.textContent = 'Verification recorded';
}
