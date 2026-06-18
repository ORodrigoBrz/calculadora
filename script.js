let selectedTip = 15;
let peopleCount = 1;

// Elementos DOM
const billInput = document.getElementById('billAmount');
const tipButtons = document.querySelectorAll('.tip-btn');
const customTipInput = document.getElementById('customTip');
const peopleCountDisplay = document.getElementById('peopleCount');
const tipPerPersonDisplay = document.getElementById('tipPerPerson');
const totalPerPersonDisplay = document.getElementById('totalPerPerson');
const totalBillDisplay = document.getElementById('totalBill');

// Event Listeners
tipButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        tipButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        selectedTip = parseInt(this.dataset.value);
        customTipInput.value = '';
        calculate();
    });
});

customTipInput.addEventListener('input', function() {
    if (this.value) {
        tipButtons.forEach(b => b.classList.remove('active'));
        selectedTip = parseFloat(this.value) || 0;
        calculate();
    }
});

billInput.addEventListener('input', calculate);
document.getElementById('increasePeople').addEventListener('click', () => {
    peopleCount++;
    peopleCountDisplay.textContent = peopleCount;
    calculate();
});
document.getElementById('decreasePeople').addEventListener('click', () => {
    if (peopleCount > 1) {
        peopleCount--;
        peopleCountDisplay.textContent = peopleCount;
        calculate();
    }
});

document.getElementById('resetBtn').addEventListener('click', resetAll);

function calculate() {
    const bill = parseFloat(billInput.value) || 0;
    
    if (bill <= 0) {
        resetDisplay();
        return;
    }

    const tipAmount = (bill * selectedTip) / 100;
    const totalBill = bill + tipAmount;
    const tipPerPerson = tipAmount / peopleCount;
    const totalPerPerson = totalBill / peopleCount;

    tipPerPersonDisplay.textContent = `R$ ${tipPerPerson.toFixed(2)}`;
    totalPerPersonDisplay.textContent = `R$ ${totalPerPerson.toFixed(2)}`;
    totalBillDisplay.textContent = `R$ ${totalBill.toFixed(2)}`;
}

function resetDisplay() {
    tipPerPersonDisplay.textContent = 'R$ 0,00';
    totalPerPersonDisplay.textContent = 'R$ 0,00';
    totalBillDisplay.textContent = 'R$ 0,00';
}

function resetAll() {
    billInput.value = '';
    peopleCount = 1;
    peopleCountDisplay.textContent = '1';
    selectedTip = 15;
    tipButtons.forEach(b => b.classList.remove('active'));
    document.querySelector('.tip-btn[data-value="15"]').classList.add('active');
    customTipInput.value = '';
    resetDisplay();
}