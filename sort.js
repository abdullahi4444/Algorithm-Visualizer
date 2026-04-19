const arrayContainer = document.getElementById('array-container');
const generateArrayBtn = document.getElementById('generate-array');
const startSortBtn = document.getElementById('start-sort');
const arraySizeInput = document.getElementById('array-size');
const sortSpeedInput = document.getElementById('sort-speed');
const algoSelect = document.getElementById('algo-select');
const compCountDisplay = document.getElementById('comp-count');
const swapCountDisplay = document.getElementById('swap-count');

let array = [];
let comps = 0;
let swaps = 0;
let isSorting = false;

function generateArray() {
  if (isSorting) return;
  arrayContainer.innerHTML = '';
  array = [];
  comps = 0;
  swaps = 0;
  updateStats();
  
  const size = parseInt(arraySizeInput.value);
  for (let i = 0; i < size; i++) {
    const value = Math.floor(Math.random() * 300) + 20;
    array.push(value);
    const bar = document.createElement('div');
    bar.classList.add('array-bar');
    bar.style.height = `${value}px`;
    bar.style.width = `${600 / size}px`;
    arrayContainer.appendChild(bar);
  }
}

function updateStats() {
  compCountDisplay.innerText = comps;
  swapCountDisplay.innerText = swaps;
}

async function sleep(ms) {
  const speed = 101 - parseInt(sortSpeedInput.value);
  return new Promise(resolve => setTimeout(resolve, speed * 2));
}

async function bubbleSort() {
  const bars = document.getElementsByClassName('array-bar');
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      bars[j].classList.add('bar-compare');
      bars[j+1].classList.add('bar-compare');
      
      comps++;
      updateStats();
      await sleep();

      if (array[j] > array[j+1]) {
        swaps++;
        updateStats();
        [array[j], array[j+1]] = [array[j+1], array[j]];
        bars[j].style.height = `${array[j]}px`;
        bars[j+1].style.height = `${array[j+1]}px`;
        bars[j].classList.add('bar-swap');
        bars[j+1].classList.add('bar-swap');
        await sleep();
      }

      bars[j].classList.remove('bar-compare', 'bar-swap');
      bars[j+1].classList.remove('bar-compare', 'bar-swap');
    }
    bars[array.length - i - 1].style.background = 'var(--success)';
  }
  bars[0].style.background = 'var(--success)';
}

async function selectionSort() {
  const bars = document.getElementsByClassName('array-bar');
  for (let i = 0; i < array.length; i++) {
    let minIdx = i;
    bars[i].classList.add('bar-swap');
    
    for (let j = i + 1; j < array.length; j++) {
      bars[j].classList.add('bar-compare');
      comps++;
      updateStats();
      await sleep();
      
      if (array[j] < array[minIdx]) {
        if (minIdx !== i) bars[minIdx].classList.remove('bar-compare');
        minIdx = j;
      } else {
        bars[j].classList.remove('bar-compare');
      }
    }
    
    if (minIdx !== i) {
      swaps++;
      updateStats();
      [array[i], array[minIdx]] = [array[minIdx], array[i]];
      bars[i].style.height = `${array[i]}px`;
      bars[minIdx].style.height = `${array[minIdx]}px`;
    }
    
    bars[i].style.background = 'var(--success)';
    if (minIdx !== i) bars[minIdx].classList.remove('bar-compare', 'bar-swap');
  }
}

async function insertionSort() {
  const bars = document.getElementsByClassName('array-bar');
  bars[0].style.background = 'var(--success)';

  for (let i = 1; i < array.length; i++) {
    let key = array[i];
    let j = i - 1;
    
    bars[i].classList.add('bar-swap');
    await sleep();

    while (j >= 0 && array[j] > key) {
      comps++;
      swaps++;
      updateStats();
      
      bars[j].classList.add('bar-compare');
      array[j + 1] = array[j];
      bars[j + 1].style.height = `${array[j + 1]}px`;
      
      await sleep();
      bars[j].classList.remove('bar-compare');
      j = j - 1;
    }
    array[j + 1] = key;
    bars[j + 1].style.height = `${key}px`;
    
    for(let k = 0; k <= i; k++) {
        bars[k].style.background = 'var(--success)';
    }
    bars[i].classList.remove('bar-swap');
  }
}

startSortBtn.addEventListener('click', async () => {
  if (isSorting) return;
  isSorting = true;
  startSortBtn.disabled = true;
  generateArrayBtn.disabled = true;
  
  const algo = algoSelect.value;
  if (algo === 'bubble') await bubbleSort();
  if (algo === 'selection') await selectionSort();
  if (algo === 'insertion') await insertionSort();
  
  isSorting = false;
  startSortBtn.disabled = false;
  generateArrayBtn.disabled = false;
});

generateArrayBtn.addEventListener('click', generateArray);
arraySizeInput.addEventListener('input', generateArray);

// Initial call
generateArray();
