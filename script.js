const ALL_12_NOTES = ["S", "r", "R", "g", "G", "M", "M'", "P", "d", "D", "n", "N"];

// Mapping for Punjabi Notation
const PUNJABI_MAP = {
    "S": "ਸ", "r": "ਰ", "R": "ਰ", "g": "ਗ", "G": "ਗ", 
    "M": "ਮ", "M'": "ਮ'", "P": "ਪ", "d": "ਧ", "D": "ਧ", 
    "n": "ਨ", "N": "ਨ"
};

const RAAG_DATABASE = {
    "Bhairav": ["S", "r", "G", "M", "P", "d", "N"],
    "Jaitsri": ["S", "r", "G", "M'", "P", "d", "N"],
    "Ramkali": ["S", "G", "M", "P", "D", "N", "r", "d"],
    "Suhi": ["S", "R", "G", "M", "P", "D", "N"],
    "Sorath": ["S", "R", "M", "P", "n", "N"],
    "Shudh Basant": ["S", "G", "M", "P", "D", "N"],
    "Poorvi Basant": ["S", "r", "G", "M'", "P", "d", "N"],
    "Asa": ["S", "R", "M", "P", "D", "S"],
    "Siree": ["S", "R", "G", "M'", "P", "D", "N"],
    "Maajh": ["S", "R", "G", "M", "P", "D", "n"],
    "Gauri": ["S", "R", "G", "M", "P", "D", "N"],
    "Devgandhari": ["S", "R", "G", "M", "P", "D", "N", "n"],
    "Bihagra": ["S", "R", "G", "M", "M'", "P", "D", "N"],
    "Vadhans": ["S", "R", "G", "M", "P", "D", "N", "n"],
    "Dhanasari": ["S", "r", "G", "M'", "P", "d", "N"],
    "Todi": ["S", "r", "g", "M'", "P", "d", "N"],
    "Bairari": ["S", "R", "G", "M'", "P", "D", "N"],
    "Tilang": ["S", "G", "M", "P", "N", "n"],
    "Bilaval": ["S", "R", "G", "M", "P", "D", "N"],
    "Gond": ["S", "R", "G", "M", "P", "n"],
    "Nat Narayan": ["S", "R", "G", "M", "P", "D", "N"],
    "Mali Gaura": ["S", "R", "G", "M", "P", "D", "N"],
    "Maru": ["S", "G", "M", "P", "n"],
    "Tukhari": ["S", "R", "G", "M'", "P", "N"],
    "Kedara": ["S", "M", "P", "D", "N", "M'"],
    "Sarang": ["S", "R", "M", "P", "n"],
    "Malar": ["S", "R", "M", "P", "n", "N"],
    "Kanra": ["S", "R", "g", "M", "P", "d", "n"],
    "Kalyan": ["S", "R", "G", "M'", "P", "D", "N"],
    "Prabhati": ["S", "R", "G", "M", "P", "D", "N"],
    "Jaijavanti": ["S", "R", "G", "M", "P", "D", "N", "r", "g", "n"]
};

let currentRaagNotes = [];
let currentLanguage = 'en'; // 'en' or 'pa'

const raagSelect = document.getElementById('raagSelect');
const activeNotesList = document.getElementById('activeNotesList');
const disabledNotesList = document.getElementById('disabledNotesList');
const langEnRadio = document.getElementById('langEn');
const langPaRadio = document.getElementById('langPa');

// Initialize Raag Menu
Object.keys(RAAG_DATABASE).forEach(r => {
    let opt = document.createElement('option');
    opt.value = r; opt.innerText = r;
    raagSelect.appendChild(opt);
});

// Helper to determine display character and style
function getNoteDisplay(noteRaw) {
    if (currentLanguage === 'pa') {
        const isKomal = (noteRaw === noteRaw.toLowerCase() && noteRaw !== 'S' && noteRaw !== 'P' && !noteRaw.includes("'"));
        return {
            text: PUNJABI_MAP[noteRaw],
            isPunjabiKomal: isKomal
        };
    }
    return { text: noteRaw, isPunjabiKomal: false };
}

function renderEditor() {
    activeNotesList.innerHTML = '';
    disabledNotesList.innerHTML = '';
    ALL_12_NOTES.forEach(note => {
        const isEnabled = currentRaagNotes.includes(note);
        const chip = document.createElement('div');
        
        const display = getNoteDisplay(note);
        
        // Apply class to chip and note text for Punjabi komal styling
        chip.className = `note-chip ${isEnabled ? 'active-chip' : 'disabled-chip'} ${display.isPunjabiKomal ? 'punjabi-komal' : ''}`;
        
        const noteTextClass = display.isPunjabiKomal ? 'note-text punjabi-komal' : 'note-text';
        chip.innerHTML = `<span class="${noteTextClass}">${display.text}</span> ${isEnabled ? '<span class="remove-x">✕</span>' : ''}`;
        
        chip.onclick = () => {
            if (isEnabled) currentRaagNotes = currentRaagNotes.filter(n => n !== note);
            else currentRaagNotes.push(note);
            renderEditor();
        };
        if (isEnabled) activeNotesList.appendChild(chip);
        else disabledNotesList.appendChild(chip);
    });
}

// Global Language Toggle Logic
function setBaseLanguage(lang) {
    currentLanguage = lang;

    // Update Editor UI
    renderEditor();

    // Update all swars already placed in the sheet
    document.querySelectorAll('.swar').forEach(swar => {
        const raw = swar.dataset.raw;
        const display = getNoteDisplay(raw);
        swar.innerText = display.text;
        if (display.isPunjabiKomal) swar.classList.add('punjabi-komal');
        else swar.classList.remove('punjabi-komal');
    });
}

if (langEnRadio) {
    langEnRadio.addEventListener('change', () => {
        if (langEnRadio.checked) setBaseLanguage('en');
    });
}

if (langPaRadio) {
    langPaRadio.addEventListener('change', () => {
        if (langPaRadio.checked) setBaseLanguage('pa');
    });
}

raagSelect.addEventListener('change', () => {
    currentRaagNotes = [...RAAG_DATABASE[raagSelect.value]];
    renderEditor();
});

// Initial Setup
currentRaagNotes = [...RAAG_DATABASE[Object.keys(RAAG_DATABASE)[0]]];
renderEditor();

function createAvartan(parentContainer) {
    const beats = parseInt(document.getElementById('taalSelect').value);
    const container = document.createElement('div');
    container.className = 'avartan-container';

    const gridStyle = `grid-template-columns: repeat(${beats}, 1fr)`;

    container.innerHTML = `
        <div class="side-controls">
            <button onclick="moveRow(this,-1)">↑</button>
            <button onclick="moveRow(this,1)">↓</button>
            <button onclick="this.closest('.avartan-container').remove()">✕</button>
        </div>
        <div class="avartan-grid" style="${gridStyle}"></div>
    `;

    const grid = container.querySelector('.avartan-grid');
    for (let i = 1; i <= beats; i++) {
        const cell = document.createElement('div');
        cell.className = 'beat-cell';
        cell.tabIndex = 0;
        cell.innerHTML = `<span style="font-size:10px; color:#94a3b8; width:100%; padding:2px">${i}</span><div class="swar-container"></div>`;
        cell.addEventListener('keydown', handleKey);
        grid.appendChild(cell);
    }

    const isElement = parentContainer instanceof HTMLElement;
    const target = isElement ? parentContainer : document.getElementById('notationSheet');
    target.appendChild(container);
    updatePageBreaks();
    return container;
}

function updatePageBreaks() {
    const rows = document.querySelectorAll('.avartan-container');
    rows.forEach((row, index) => {
        row.classList.remove('page-break-row');
        if ((index + 1) % 4 === 0 && index !== rows.length - 1) {
            row.classList.add('page-break-row');
        }
    });
}

function createSection() {
    const sectionWrapper = document.createElement('div');
    sectionWrapper.className = 'section-wrapper';
    sectionWrapper.innerHTML = `
        <div class="section-separator">
            <input type="text" class="section-heading" placeholder="Section Heading" />
            <button class="section-remove" title="Remove Section">✕</button>
            <hr />
        </div>
    `;

    const notationSheet = document.getElementById('notationSheet');
    notationSheet.appendChild(sectionWrapper);

    const avartanElem = createAvartan(sectionWrapper);

    sectionWrapper.querySelector('.section-remove').addEventListener('click', () => {
        sectionWrapper.remove();
        avartanElem.remove();
        updatePageBreaks();
    });
}

function handleKey(e) {
    const cell = e.currentTarget;

    if (e.key === 'Alt') return;

    if (e.key === 'Tab') {
        e.preventDefault();
        const grid = cell.closest('.avartan-grid');
        if (!grid) return;

        const beatCells = Array.from(grid.children).filter(ch => ch.classList.contains('beat-cell'));
        const idx = beatCells.indexOf(cell);

        if (idx === beatCells.length - 1) {
            createAvartan();
            const newAvartan = document.getElementById('notationSheet').lastElementChild;
            const firstNewCell = newAvartan?.querySelector('.beat-cell');
            if (firstNewCell) firstNewCell.focus();
        } else if (idx >= 0) {
            const nextCell = beatCells[idx + 1];
            if (nextCell) nextCell.focus();
        }

        return;
    }

    const container = cell.querySelector('.swar-container');
    
    if (e.key === 'Backspace') {
        e.preventDefault();
        if (container.lastChild) container.removeChild(container.lastChild);
        container.classList.toggle('multiple-notes', container.children.length > 1);
        return;
    }

    if (e.key === ' ') { 
        e.preventDefault();
        if (container.lastChild) container.lastChild.dataset.locked = "true";
        return;
    }

    const char = e.key.toUpperCase();
    const valid = ['S', 'R', 'G', 'M', 'P', 'D', 'N'];
    if (!valid.includes(char)) return;
    e.preventDefault();

    const possible = currentRaagNotes.filter(n => n.toUpperCase().startsWith(char));
    
    if (possible.length === 0) {
        alert(`Note family "${char}" is not part of the active notes for this Raag.`);
        return;
    }

    let note = possible[0];
    const last = container.lastChild;

    if (last && !last.dataset.locked && possible.length > 1 && last.dataset.raw.toUpperCase().startsWith(char)) {
        container.removeChild(last);
        note = possible[(possible.indexOf(last.dataset.raw) + 1) % possible.length];
    }

    const swar = document.createElement('span');
    swar.className = 'swar';
    swar.dataset.raw = note;
    
    // Apply initial display based on language
    const display = getNoteDisplay(note);
    swar.innerText = display.text;
    if (display.isPunjabiKomal) swar.classList.add('punjabi-komal');
    
    if (e.shiftKey) swar.classList.add('high');
    else if (e.altKey) swar.classList.add('low');

    container.appendChild(swar);
    container.classList.toggle('multiple-notes', container.children.length > 1);
}

function moveRow(b,d){
    const r=b.closest('.avartan-container');
    if(d===-1&&r.previousElementSibling)r.parentNode.insertBefore(r,r.previousElementSibling);
    else if(d===1&&r.nextElementSibling)r.parentNode.insertBefore(r.nextElementSibling,r);
}

document.getElementById('addRowBtn').onclick = () => createAvartan();
document.getElementById('addSectionBtn').onclick = createSection;
createAvartan();
updatePageBreaks();

// ... (Keep all existing code from top until the end of createAvartan) ...

function exportToPDF() {
    const element = document.getElementById('appContainer') || document.querySelector('.app-container'); // The main wrapper
    if (!element) {
        alert('Unable to find notation section to export.');
        return;
    }
    const raagName = document.getElementById('raagSelect').value;
    const taalValue = document.getElementById('taalSelect').value;
    const taalText = document.getElementById('taalSelect').options[document.getElementById('taalSelect').selectedIndex].text;
    const activeNotes = currentRaagNotes.map(n => getNoteDisplay(n).text).join(' ');

    // Hide main app header and raag editor/docs, keep only notation content + metadata
    const headerMain = document.querySelector('.header-main');
    const raagEditor = document.querySelector('.raag-editor');
    const docsSection = document.querySelector('.docs');
    const headerMainDisplayBackup = headerMain ? headerMain.style.display : null;
    const raagEditorDisplayBackup = raagEditor ? raagEditor.style.display : null;
    const docsDisplayBackup = docsSection ? docsSection.style.display : null;
    if (headerMain) headerMain.style.display = 'none';
    if (raagEditor) raagEditor.style.display = 'none';
    if (docsSection) docsSection.style.display = 'none';

    // 1. Temporarily hide buttons and extra controls for capture
    const buttons = document.querySelectorAll('.side-controls, .global-controls, button');
    buttons.forEach(btn => btn.style.visibility = 'hidden');

    // 2. Create a clean header for the PDF (tight spacing)
    const header = document.createElement('div');
    header.id = 'pdf-header';
    header.innerHTML = `
        <h1 style="text-align:center; color:#1e293b; margin:0; padding:0;">${raagName}</h1>
        <p style="text-align:center; color:#64748b; margin:2px 0 2px 0;">
            <b>Taal:</b> ${taalText} (${taalValue} beats) | <b>Language:</b> ${currentLanguage === 'pa' ? 'Punjabi' : 'English'}
        </p>
        <p style="text-align:center; color:#64748b; margin:2px 0 4px 0;">
            <b>Active Notes:</b> ${activeNotes}
        </p>
    `;
    element.prepend(header);

    // 3. PDF Configuration
    const opt = {
        margin:       [15, 15],
        filename:     `${raagName}_Notation.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, letterRendering: true },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'landscape' }
    };

    // 4. Generate PDF
    html2pdf().set(opt).from(element).save().then(() => {
        // 5. Cleanup: Restore buttons + hidden sections, and remove temporary header
        buttons.forEach(btn => btn.style.visibility = 'visible');
        if (headerMain) headerMain.style.display = headerMainDisplayBackup || '';
        if (raagEditor) raagEditor.style.display = raagEditorDisplayBackup || '';
        if (docsSection) docsSection.style.display = docsDisplayBackup || '';
        header.remove();
    });
}

// Attach the event listener
document.getElementById('printBtn').onclick = exportToPDF;

// ... (Keep handleKey, moveRow, and initial createAvartan calls exactly as they were) ...