
// header left section
const patientName = document.getElementById('patientName');
const age = document.getElementById('age');
const patientNameField = document.querySelector('.patient-name-field');
const patientNameTrigger = patientNameField.querySelector('.patient-edit-trigger');
const patientNameValue = patientNameField.querySelector('.name-value');
const ageField = document.querySelector('.age-field');
const ageTrigger = ageField.querySelector('.patient-edit-trigger');
const ageUnitOptions = document.getElementById('ageUnitOptions');
const ageValueDisplay = ageField.querySelector('.age-value');
const weight = document.getElementById('weight');
const weightField = document.querySelector('.weight-field');
const weightTrigger = weightField.querySelector('.patient-edit-trigger');
const weightUnit = document.getElementById('weightUnit');
const weightValueDisplay = weightField.querySelector('.weight-value');
const genderField = document.querySelector('.gender-field');
const genderTrigger = genderField.querySelector('.patient-edit-trigger');
const genderOptions = document.getElementById('gender');
const genderValueDisplay = genderField.querySelector('.gender-value');

function getSelectedGender() {
    return document.querySelector('input[name="patientGender"]:checked')?.value || '';
}

function closePatientNameEditor() {
    const value = patientName.value.trim();
    patientName.hidden = true;
    patientNameValue.textContent = value;
    patientNameValue.hidden = value === '';
    patientNameTrigger.hidden = value !== '';
}

function closeAgeEditor() {
    const value = age.value.trim();
    const selectedUnit = document.querySelector('input[name="ageUnit"]:checked')?.value || 'Y';
    age.hidden = true;
    ageUnitOptions.hidden = true;
    ageValueDisplay.textContent = value ? `${value}${selectedUnit}` : '';
    ageValueDisplay.hidden = value === '';
    ageTrigger.hidden = value !== '';
}

function closeWeightEditor() {
    const value = weight.value.trim();
    weight.hidden = true;
    weightUnit.hidden = true;
    weightValueDisplay.textContent = value ? `${value} kg` : '';
    weightValueDisplay.hidden = value === '';
    weightTrigger.hidden = value !== '';
}

function closeGenderEditor() {
    const value = getSelectedGender();
    genderOptions.hidden = true;
    genderValueDisplay.textContent = value;
    genderValueDisplay.hidden = value === '';
    genderTrigger.hidden = value !== '';
}

function openPatientNameEditor() {
    patientName.hidden = false;
    patientNameValue.hidden = true;
    patientNameTrigger.hidden = true;
    patientName.focus();
}

function openAgeEditor() {
    age.hidden = false;
    ageUnitOptions.hidden = false;
    ageValueDisplay.hidden = true;
    ageTrigger.hidden = true;
    age.focus();
}

function openWeightEditor() {
    weight.hidden = false;
    weightUnit.hidden = false;
    weightValueDisplay.hidden = true;
    weightTrigger.hidden = true;
    weight.focus();
}

function openGenderEditor() {
    genderOptions.hidden = false;
    genderValueDisplay.hidden = true;
    genderTrigger.hidden = true;
}

patientNameTrigger.addEventListener('click', openPatientNameEditor);
patientNameValue.addEventListener('click', openPatientNameEditor);
ageTrigger.addEventListener('click', openAgeEditor);
ageValueDisplay.addEventListener('click', openAgeEditor);
weightTrigger.addEventListener('click', openWeightEditor);
weightValueDisplay.addEventListener('click', openWeightEditor);
genderTrigger.addEventListener('click', openGenderEditor);
genderValueDisplay.addEventListener('click', openGenderEditor);
genderOptions.querySelectorAll('input[name="patientGender"]').forEach((radio) => {
    radio.addEventListener('change', closeGenderEditor);
});
document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (!patientNameField.contains(target)) closePatientNameEditor();
    if (!ageField.contains(target)) closeAgeEditor();
    if (!weightField.contains(target)) closeWeightEditor();
    if (!genderField.contains(target)) closeGenderEditor();
});
closePatientNameEditor();
closeAgeEditor();
closeWeightEditor();
closeGenderEditor();

// Refresh the collapsed "Click here" / value displays after values are
// set programmatically (e.g. when a saved prescription is loaded).
window.refreshPatientFieldDisplays = function () {
    closePatientNameEditor();
    closeAgeEditor();
    closeWeightEditor();
    closeGenderEditor();
};
const date = document.getElementById('date');
const datePicker = document.getElementById('datePicker');
const dateDay = document.getElementById('dateDay');
const dateMonth = document.getElementById('dateMonth');
const dateYear = document.getElementById('dateYear');
const cancelDate = document.getElementById('cancelDate');
const applyDate = document.getElementById('applyDate');

// patient section
const phonefield = document.getElementById('phonefield');
// popup layout
const dialog = document.getElementById('myPopup');
const confirmBtn = document.getElementById('confirmBtn');
const label = document.getElementById('label');
const inputField = document.getElementById('popupInput');
const cancelBtn = document.getElementById('cancelButn');

// CC list items
const cclist = document.getElementById('ccList');
const ccitems = document.querySelectorAll('#ccList li');
const ccinput = document.getElementById('ccinput');
const addcc = document.getElementById('addcc');
const ccsuggestionList = document.getElementById('ccsuggestionList');

//past history items
const pastHistoryList = document.getElementById('pastHistoryList');
const pastHistoryInput = document.getElementById('pastHistoryInput');
const addPastHistory = document.getElementById('addPastHistory');

// OE list items
const oelist = document.getElementById('oeList');
const oeitems = document.querySelectorAll('#oeList li');
const oeinput = document.getElementById('oeinput');
const addoe = document.getElementById('addoe');

// adv list items
const investigationList = document.getElementById('advList');
const advItems = document.querySelectorAll('#advList li');
const advinput = document.getElementById('advinput');
const addadv = document.getElementById('addadv');
const invsuggestionList = document.getElementById('invsuggestionList');


// drugInput layout items

const addDrug = document.getElementById('addDrug'); // button
const drugList = document.getElementById('rxList');
const drugNameInput = document.getElementById('drugName'); // 
const doses = document.getElementById('dose');
const duration = document.getElementById('duration');
const dayWeekMonth = document.getElementById('dayWeekMonth');
const mealRelation = document.getElementById('mealRelation');
const suggestion = document.getElementById('suggestion');
const drugSuggestionList = document.getElementById('suggestionList');
const dosesList = document.getElementById('dosesList');
const alertText = document.getElementById('alert');

// advice list layout items
const adviceList = document.getElementById('adviceList');
const adviceInput = document.getElementById('adviceInput');
const adviceSiggestionList = document.getElementById('adviceSiggestionList');
const addAdvice = document.getElementById('addAdvice');

//edit drug  popup
const drugEdit = document.getElementById('drugEdit');
const cancelEdit = document.getElementById('cancelEdit');
const confirmEdit = document.getElementById('confirmEdit');
const editlabel = document.getElementById('editlabel');
const editInput = document.getElementById('editInput');
const drugEditSection = document.getElementById('drugEditSection');
const durationEdit = document.getElementById('durationEdit');
const editDayWeekMonth = document.getElementById('editDayWeekMonth');
const editMealRelation = document.getElementById('editMealRelation');
const editSuggestion = document.getElementById('editSuggestion');
const editsuggestionList = document.getElementById('editsuggestionList')

// print and download function
const downloadBtn = document.getElementById('download');
const element = document.getElementById('page');
const phone = document.getElementById('phone');

document.addEventListener('keydown', confirm);
document.addEventListener('keydown', cancel);

const currentDate = new Date();
date.innerText = formatPrescriptionDate(currentDate);

const monthNames = Array.from({ length: 12 }, (_, index) =>
    new Intl.DateTimeFormat('en', { month: 'long' }).format(new Date(2025, index, 1))
);

monthNames.forEach((month, index) => {
    dateMonth.add(new Option(month, String(index + 1)));
});

for (let year = 1900; year <= currentDate.getFullYear() + 20; year += 1) {
    dateYear.add(new Option(String(year), String(year)));
}

function formatPrescriptionDate(value) {
    return [
        String(value.getDate()).padStart(2, '0'),
        String(value.getMonth() + 1).padStart(2, '0'),
        value.getFullYear()
    ].join('/');
}

function getDateParts(value) {
    const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value);
    if (!match) {
        return new Date();
    }

    const [, day, month, year] = match;
    const parsedDate = new Date(Number(year), Number(month) - 1, Number(day));
    if (
        parsedDate.getFullYear() !== Number(year) ||
        parsedDate.getMonth() !== Number(month) - 1 ||
        parsedDate.getDate() !== Number(day)
    ) {
        return new Date();
    }

    return parsedDate;
}

function updateDateDays(selectedDay) {
    const year = Number(dateYear.value);
    const month = Number(dateMonth.value);
    const daysInMonth = new Date(year, month, 0).getDate();
    const day = Math.min(selectedDay, daysInMonth);

    dateDay.replaceChildren();
    for (let value = 1; value <= daysInMonth; value += 1) {
        dateDay.add(new Option(String(value).padStart(2, '0'), String(value)));
    }
    dateDay.value = String(day);
}

date.addEventListener('click', () => {
    const selectedDate = getDateParts(date.innerText);
    dateMonth.value = String(selectedDate.getMonth() + 1);
    dateYear.value = String(selectedDate.getFullYear());
    updateDateDays(selectedDate.getDate());
    datePicker.showModal();
});

dateMonth.addEventListener('change', () => updateDateDays(Number(dateDay.value)));
dateYear.addEventListener('change', () => updateDateDays(Number(dateDay.value)));
cancelDate.addEventListener('click', () => datePicker.close());
applyDate.addEventListener('click', () => {
    date.innerText = formatPrescriptionDate(new Date(
        Number(dateYear.value),
        Number(dateMonth.value) - 1,
        Number(dateDay.value)
    ));
    datePicker.close();
});

ccinput.addEventListener('input', () => {

    if (ccinput.value !== '') {
        addcc.style.background = '#5ccf6b'
        addcc.innerText = '\u2794'

    } else {
        resetActiveBtn(addcc);
    }

});

pastHistoryInput.addEventListener('input', () => {
    if (pastHistoryInput.value !== '') {
        addPastHistory.style.background = '#5ccf6b';
        addPastHistory.innerText = '\u2794';
    } else {
        resetActiveBtn(addPastHistory);
    }
});

oeinput.addEventListener('input', () => {

    if (oeinput.value !== '') {
        addoe.style.background = '#5ccf6b'
        addoe.innerText = '\u2794'
    } else {
        resetActiveBtn(addoe)
    }

});

advinput.addEventListener('input', () => {

    if (advinput.value !== '') {
        addadv.style.background = '#5ccf6b'
        addadv.innerText = '\u2794'
    } else {
        resetActiveBtn(addadv)
    }

});

addcc.addEventListener('click', () => {

    const newListItem = ccinput.value;
    if (ccinput.value.trim() === '') return;
    addtoListItems(newListItem, cclist, ccinput);
    resetActiveBtn(addcc)
});

addPastHistory.addEventListener('click', () => {
    if (pastHistoryInput.value.trim() === '') return;
    addtoListItems(pastHistoryInput.value, pastHistoryList, pastHistoryInput);
    resetActiveBtn(addPastHistory);
});

cclist.addEventListener('click', function (e) {
    // Check if the clicked element is a SPAN
    if (e.target.tagName === "SPAN") {
        // Remove the parent <li> element
        e.target.parentElement.remove();
    }
});

pastHistoryList.addEventListener('click', (event) => {
    if (event.target.tagName === 'SPAN') {
        event.target.parentElement.remove();
    }
});


addoe.addEventListener('click', () => {

    const newListItem = oeinput.value;
    if (oeinput.value.trim() === '') return;
    addtoListItems(newListItem, oelist, oeinput);
    resetActiveBtn(addoe)
});

oelist.addEventListener('click', function (e) {
    if (e.target instanceof HTMLInputElement && e.target.classList.contains('oeinput')) {
        updateOEFieldVisibility(e.target);
    }

    // Check if the clicked element is a SPAN
    if (e.target.tagName === "SPAN") {
        // Remove the parent <li> element
        e.target.parentElement.remove();
        e.target.childElement.remove();
    }
});

function updateOEFieldVisibility(input) {
    const listItem = input.closest('#oeList li');
    if (!listItem) return;
    listItem.classList.toggle('oe-field-empty', input.value.trim() === '');
}

oelist.querySelectorAll('li input.oeinput').forEach(updateOEFieldVisibility);
oelist.addEventListener('input', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.classList.contains('oeinput')) {
        updateOEFieldVisibility(event.target);
    }
});

addadv.addEventListener('click', () => {

    const newListItem = advinput.value;
    if (advinput.value.trim() === '') return;
    addCheckBox(newListItem, investigationList, advinput);
    resetActiveBtn(addadv)
});

investigationList.addEventListener('click', function (e) {
    // Check if the clicked element is a SPAN
    if (e.target.tagName === "SPAN") {
        // Remove the parent <li> element
        e.target.parentElement.remove();
    }
});

if (drugList.children.length === 0) drugList.style.display = 'none'

mealRelation.addEventListener('click', () => {
    alertText.style.display = 'none';
});

dayWeekMonth.addEventListener('change', () => {
    // If the user selects anything other than the default/empty value
    if (dayWeekMonth.value !== "select") {
        alertText.style.display = "none";
    }
});


const enToBn = (number) => {
    return number.toString().replace(/[0-9]/g, d => '০১২৩৪৫৬৭৮৯'[d]);
};

for (let i = 1; i <= 30; i++) {
    const option = document.createElement('option');

    option.value = enToBn(i);
    option.textContent = enToBn(i);

    duration.appendChild(option);
}

addDrug.addEventListener('click', () => {
    const items = document.createElement('li');
    // items.textContent = 'some text';
    drugList.append(items);

    const drugName = document.createElement('strong')
    drugName.innerHTML = drugNameInput.value;

    const span = document.createElement('span');
    span.innerHTML = "\u00d7";

    // const form = document.getElementById('mealRelation');
    const data = new FormData(mealRelation);
    const mealStatus = data.get('mealTime');

    let suggest;

    let durationValue = duration.value;
    if (suggestion.value !== '') suggest = " | " + suggestion.value;
    else suggest = '';

    if (dayWeekMonth.value === 'চলবে') {
        durationValue = '-';
    }
    const dose = document.createElement('div');
    dose.classList.add('kalpurush');
    dose.innerHTML = doses.value +
        " | " +
        mealStatus +
        " | " +
        durationValue +
        " " +
        dayWeekMonth.value +

        suggest;


    if (drugNameInput.value.trim() === '' ||
        doses.value.trim() === '' ||
        duration.value.trim() === '' ||
        dayWeekMonth.value === 'select' ||
        !data.has('mealTime')) {
        // alert("Please fill all fields!");
        alertText.style.display = "block";
        return; // This STOPS the function right here
    }



    items.appendChild(drugName)
        .appendChild(span);
    items.appendChild(dose);
    drugList.append(items)

    drugList.style.display = 'block'

    drugNameInput.value = "";
    doses.value = "";
    duration.value = "১";
    suggestion.value = "";
    mealRelation.reset();
    dayWeekMonth.selectedIndex = 0;

    // else drugName.innerText = 'Add drug na'
});

drugNameInput.addEventListener('input', function () {
    const alert = document.getElementById('alert');
    if (this.value.trim() !== '')
        alert.style.display = "none";
});

drugSuggestionList.addEventListener('click', function (e) {
    drugNameInput.value = e.target.innerHTML;
    drugSuggestionList.style.display = 'none'
});

editsuggestionList.addEventListener('click', function (e) {
    editInput.value = e.target.innerHTML;
    editsuggestionList.style.display = 'none'
});

ccsuggestionList.addEventListener('click', function (e) {
    ccinput.value = e.target.innerHTML;
    ccsuggestionList.style.display = 'none'
});

invsuggestionList.addEventListener('click', function (e) {
    addadv.value = ''
    invsuggestionList.style.display = 'none'
    addCheckBox(e.target.innerHTML, investigationList, advinput);
});


dosesList.addEventListener('click', function (e) {

    dosesList.style.display = 'none'
    doses.value = e.target.innerHTML;
});

doses.addEventListener('input', function () {
    const alert = document.getElementById('alert');
    if (this.value.trim() !== '')
        alert.style.display = "none";
});
duration.addEventListener('input', function () {
    const alert = document.getElementById('alert');
    if (this.value.trim() !== '')
        alert.style.display = "none";
});

// const drugList = getElementById('rxList');
let targetElement;
drugList.addEventListener('click', function (e) {
    // Check if the clicked element is a SPAN
    if (e.target.tagName === "SPAN") {
        // Remove the parent <li> element
        e.target.closest('li').remove();
        if (drugList.children.length === 0) {
            drugList.style.display = 'none';
        }
    }

    if (e.target.tagName === "STRONG") {
        editlabel.innerText = 'Edit drug'
        editInput.value = e.target.innerText.replace(/×/g, '').trim();
        targetElement = e.target

        drugNameInput.value = ''
        drugEditSection.style.display = 'none'
        drugEdit.showModal();
    }

    if (e.target.tagName === "DIV") {
        editlabel.innerText = 'Edit dose'
        editInput.value = e.target.innerText
        targetElement = e.target
        drugNameInput.value = '' // to clear druginput layout drugname input
        drugEditSection.style.display = 'block'
        const newInput = editInput.value;
        const stringPart = newInput.split('|').map(item => item.trim());
        editInput.value = stringPart[0] // 1+0+1
        for (let i = 1; i <= 30; i++) {
            const option = document.createElement('option');

            option.value = enToBn(i);
            option.textContent = enToBn(i);

            durationEdit.appendChild(option)
        }
        durationEdit.value = stringPart[2].slice(0, 2).trim() // ৭ দিন
        editDayWeekMonth.value = stringPart[2].slice(2).trim() // দিন মাস চলবে 

        if (stringPart[1] === "খাবার আগে") document.getElementById('editbm').checked = true
        else document.getElementById('editam').checked = true

        editSuggestion.value = stringPart[3] || '' // জ্বর থাকলে


        drugEdit.showModal();
    }

});

cancelEdit.addEventListener('click', () => {
    drugEdit.close();
});
confirmEdit.addEventListener('click', () => {
    const newInput = editInput.value;

    if (targetElement.tagName === "STRONG")
        targetElement.innerHTML = newInput + '<span>×</span>'
    else {
        const stringPart = newInput.split('|').map(item => item.trim());
        console.log(stringPart[0])
        targetElement.innerHTML = newInput

        // getting form data

        const data = new FormData(editMealRelation);
        const editmealStatus = data.get('editmealTime');

        let suggest;

        let durationValue = durationEdit.value;
        if (editSuggestion.value !== '') suggest = " | " + editSuggestion.value;
        else suggest = '';

        if (editDayWeekMonth.value === 'চলবে') {
            durationValue = '-';
        }

        const dose = document.createElement('div');
        dose.classList.add('kalpurush');
        dose.innerHTML = editInput.value +
            " | " +
            editmealStatus +
            " | " +
            durationValue +
            " " +
            editDayWeekMonth.value +

            suggest;

        targetElement.innerHTML = dose.innerText
    }


    drugEdit.close();
});

adviceList.addEventListener('click', function (e) {
    if (e.target.tagName === "SPAN") {
        // Remove the parent <li> element
        e.target.closest('li').remove();
        if (adviceList.children.length === 0) {
            adviceList.style.display = 'none';
        }
    }
});

adviceSiggestionList.addEventListener('click', function (e) {
    adviceInput.value = e.target.innerHTML;
    adviceSiggestionList.style.display = 'none'
});

addAdvice.addEventListener('click', function (e) {
    const newAdviceItem = adviceInput.value;
    adviceList.style.display = 'block'
    addtoListItems(newAdviceItem, adviceList, adviceInput);
});

// One single, permanent confirm listener



function confirm(event) {
    if (event.key === 'Enter' && !datePicker.open && event.target !== date) {
        addcc.style.background = '#d1d1d1'
        addoe.style.background = '#d1d1d1'
        addadv.style.background = '#d1d1d1'
        resetActiveBtn(addcc)
        resetActiveBtn(addoe)
        resetActiveBtn(addadv)
        if (ccinput.value.trim() !== '') {
            const newCCItem = ccinput.value;
            addtoListItems(newCCItem, cclist, ccinput);
        }
        if (pastHistoryInput.value.trim() !== '') {
            addtoListItems(pastHistoryInput.value, pastHistoryList, pastHistoryInput);
            resetActiveBtn(addPastHistory);
        }
        if (oeinput.value.trim() !== '') {
            const newOEItem = oeinput.value;
            addtoListItems(newOEItem, oelist, oeinput);
        }
        if (advinput.value.trim() !== '') {
            const newOEItem = advinput.value;
            addCheckBox(newOEItem, investigationList, advinput);
            invsuggestionList.style.display = 'none'
        }
        if (doses.value.trim() !== '') {
            dosesList.style.display = 'none'
        }
        if (drugNameInput.value.trim() !== '') {
            drugSuggestionList.style.display = 'none'
        }
        if (adviceInput.value.trim() !== '') {
            const newAdviceItem = adviceInput.value;
            adviceList.style.display = 'block'
            addtoListItems(newAdviceItem, adviceList, adviceInput);
        }
    }

}

function cancel(event) {
    if (event.key === 'Escape') {
        dialog.close();
    }
}

function addtoListItems(eliment, targetList, targetInput) {
    const items = document.createElement('li');
    items.textContent = eliment;

    let span = document.createElement('span')
    span.innerHTML = "\u00d7"
    items.appendChild(span);
    targetInput.value = '';
    targetList.prepend(items);
    ccsuggestionList.style.display = 'none'
    invsuggestionList.style.display = 'none'
}

function addCheckBox(eliment, targetList, targetInput) {
    const items = document.createElement('li');

    let checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = true;
    checkbox.textContent = eliment;
    items.appendChild(checkbox);
    items.append(` ${eliment}`);
    targetList.prepend(items); // join at top of list
    invsuggestionList.style.display = 'none'
    targetInput.value = '';
}

function resetActiveBtn(button) {
    button.style.background = '#d1d1d1'
    button.innerText = '+'
}

const temp = document.getElementById('temp');
temp.addEventListener('click', () => {

    const text = temp.innerText + '  ℉';
    temp.value = text;
});

const bp = document.getElementById('bp');
bp.addEventListener('click', () => {

    const text = bp.innerText + '  mmHg';
    bp.value = text;
});

// print pdf 

// import html2canvas from 'html2canvas';
// import { jsPDF } from 'jspdf';

// html2canvas(document.querySelector("#prescription")).then(canvas => {
//     document.body.appendChild(canvas);
// });

// const pdf = new jsPDF('p', 'mm', 'a4'); // Explicitly defining A4 layout
// const download = document.getElementById('download');
// const page = document.getElementById('page');


const isMobile = /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(
    navigator.userAgent
);


document.addEventListener('prescription:download', async (event) => {
    const downloaded = await downloadPrescriptionPdf();
    event.detail.onComplete(downloaded);
});

export async function downloadPrescriptionPdf() {
    const originalText = downloadBtn.textContent.trim();
    downloadBtn.innerText = "Generating PDF...";
    downloadBtn.disabled = true;

    const viewportMeta = document.querySelector('meta[name="viewport"]');
    const originalViewport = viewportMeta ? viewportMeta.getAttribute('content') : null;

    mobileDesktopView();
    const restorePrintLayout = togglePrint();

    const restorePage = () => {
        restorePrintLayout();
        if (viewportMeta && originalViewport !== null) {
            viewportMeta.setAttribute('content', originalViewport);
        }
        downloadBtn.disabled = false;
        downloadBtn.innerText = originalText;
    };

    const options = {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
    };

    let failed = false;

    try {
        const canvas = await html2canvas(element, options);
        const imgData = canvas.toDataURL('image/jpeg', 0.92);
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = 210;
        const pdfHeight = 297;
        const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height);
        const imgWidth = canvas.width * ratio;
        const imgHeight = canvas.height * ratio;
        const imgX = (pdfWidth - imgWidth) / 2;

        pdf.addImage(imgData, 'JPEG', imgX, 0, imgWidth, imgHeight, undefined, 'FAST');
        const ageUnit = document.querySelector('input[name="ageUnit"]:checked')?.value || 'Y';
        const ageLabel = age.value ? `${age.value} ${ageUnit}` : '';
        const pdfName = sanitizeFileName(`${patientName.value} ${ageLabel}`.trim());
        pdf.save(pdfName + '.pdf');
        return true;
    } catch (error) {
        failed = true;
        console.error("PDF generation failed:", error);
        return false;
    } finally {
        restorePage();
        if (failed) {
            downloadBtn.innerText = "Download Failed";
            setTimeout(() => {
                downloadBtn.innerText = originalText;
            }, 3000);
        }
    }
}

function sanitizeFileName(name) {
    const cleaned = (name || '')
        .replace(/[\\/:*?"<>|]/g, '-')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 80);

    if (cleaned !== '') return cleaned;

    const now = new Date();
    const stamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    return `Prescription ${stamp}`;
}

function togglePrint() {
    const originalStyles = new Map();
    const originalHiddenStates = new Map();
    document.body.classList.add('preview-mode');

    const setStyle = (el, property, value) => {
        if (!el) return;
        if (!originalStyles.has(el)) {
            originalStyles.set(el, el.style.cssText);
        }
        el.style[property] = value;
    };

    const setHidden = (el, hidden) => {
        if (!originalHiddenStates.has(el)) {
            originalHiddenStates.set(el, el.hidden);
        }
        el.hidden = hidden;
    };

    // Call the function when needed (e.g., on form submit or button click)

    const ageValue = document.getElementById('age').value;
    const selectedUnit = document.querySelector('input[name="ageUnit"]:checked')?.value || '';
    const weightValue = weight.value.trim();
    const genderUnit = document.querySelector('input[name="patientGender"]:checked')?.value || '';
    const agePrintValue = document.querySelector('.age-value');
    const weightPrintValue = document.querySelector('.weight-value');
    const genderPrintValue = document.querySelector('.gender-print-value');
    agePrintValue.textContent = ageValue ? `${ageValue}${selectedUnit}` : '';
    weightPrintValue.textContent = weightValue ? `${weightValue} kg` : '';
    genderPrintValue.textContent = genderUnit;
    setStyle(agePrintValue, 'display', ageValue ? 'inline' : 'none');
    setHidden(agePrintValue, !ageValue);
    setStyle(weightPrintValue, 'display', weightValue ? 'inline' : 'none');
    setHidden(weightPrintValue, !weightValue);
    setStyle(genderPrintValue, 'display', genderUnit ? 'inline' : 'none');
    setStyle(genderValueDisplay, 'display', 'none');
    document.querySelectorAll('.patient-edit-trigger').forEach((trigger) => {
        setStyle(trigger, 'display', 'none');
    });
    setStyle(age, 'display', 'none');
    setStyle(document.getElementById('ageUnitOptions'), 'display', 'none');
    setStyle(weight, 'display', 'none');
    setStyle(weightUnit, 'display', 'none');
    setStyle(document.getElementById('gender'), 'display', 'none');

    setStyle(phonefield, 'display', 'none');
    setStyle(ccinput, 'display', 'none');
    setStyle(cclist, 'background', 'none');
    setStyle(addcc, 'display', 'none');

    setStyle(pastHistoryInput, 'display', 'none');
    setStyle(pastHistoryList, 'background', 'none');
    setStyle(addPastHistory, 'display', 'none');

    setStyle(oeinput, 'display', 'none');
    setStyle(oelist, 'background', 'none');
    setStyle(addoe, 'display', 'none');
    oelist.querySelectorAll('li').forEach((listItem) => {
        const field = listItem.querySelector('input.oeinput');
        if (field && field.value.trim() === '') {
            setStyle(listItem, 'display', 'none');
        }
    });

    setStyle(advinput, 'display', 'none');
    setStyle(addadv, 'display', 'none');
    setStyle(adviceList, 'background', 'none');

    setStyle(adviceInput, 'display', 'none');
    setStyle(addAdvice, 'display', 'none');
    setStyle(investigationList, 'background', 'none');

    const additionalHeader = document.getElementById('additionalHeader');
    setStyle(additionalHeader, 'background', 'none');
    setStyle(additionalHeader, 'border', 'none');

    setStyle(addDrug, 'display', 'none');
    const durgInputLayout = document.getElementById('durgInputLayout');
    setStyle(durgInputLayout, 'display', 'none');
    const rxList = document.getElementById('rxList');
    setStyle(rxList, 'background', 'none');
    setStyle(adviceSiggestionList, 'background', 'none');

    // Get all span elements on the page
    const spans = document.querySelectorAll('span');

    spans.forEach(span => {
        // Check if the text inside matches the '×' close symbol
        if (span.textContent === '×') {
            setStyle(span, 'display', 'none');
        }
    });

    const inputs = document.querySelectorAll('input');

    inputs.forEach(input => {
        if (input.value.trim() === '') {
            setStyle(input, 'display', 'none');
        } else {
            setStyle(input, 'border', 'none');
        }
    });

    const checkboxs = document.querySelectorAll('input');

    checkboxs.forEach(input => {
        const listItem = input.closest('li');

        if (input.type === 'checkbox') {
            // If it's a checkbox and it is NOT checked, hide the entire li
            if (!input.checked) {
                setStyle(listItem, 'display', 'none');
            } else {
                setStyle(input, 'display', 'none');
            }
        }
    });

    return () => {
        document.body.classList.remove('preview-mode');
        originalStyles.forEach((cssText, el) => {
            el.style.cssText = cssText;
        });
        originalHiddenStates.forEach((hidden, el) => {
            el.hidden = hidden;
        });
    };
}

// in-page preview of the layout that will be printed / downloaded
const previewBtn = document.getElementById('preview');
let restorePreviewLayout = null;
const previewViewportMeta = document.querySelector('meta[name="viewport"]');
let previewOriginalViewport = null;

previewBtn.addEventListener('click', () => {
    if (restorePreviewLayout) {
        restorePreviewLayout();
        restorePreviewLayout = null;
        if (previewOriginalViewport !== null) {
            previewViewportMeta.setAttribute('content', previewOriginalViewport);
            previewOriginalViewport = null;
        }
        previewBtn.innerText = 'Preview';
    } else {
        // Preview always renders the desktop-width layout that print/PDF uses.
        // (Browsers ignore the viewport meta on desktop, so this only affects mobile.)
        if (previewViewportMeta) {
            previewOriginalViewport = previewViewportMeta.getAttribute('content');
            mobileDesktopView();
        }
        restorePreviewLayout = togglePrint();
        previewBtn.innerText = 'Exit Preview';
    }
});

// prevent cltr+P
window.addEventListener('keydown', function (e) {
    // Check if 'P' key is pressed
    const isPKey = e.key === 'p' || e.key === 'P' || e.keyCode === 80;

    // Detect Ctrl (Windows) or Cmd (Mac)
    const isControlKey = e.ctrlKey || e.metaKey;

    if (isControlKey && isPKey) {
        // 1. Stop the browser's default print dialog from opening
        e.preventDefault();

        // 2. Trigger your custom print action/button click
        // triggerCustomPrint(); 
    }
});


// force mobile to load desktop view
function mobileDesktopView() {
    let viewport = document.querySelector('meta[name="viewport"]');

    // 2. If it doesn't exist, create one
    if (!viewport) {
        viewport = document.createElement('meta');
        viewport.name = 'viewport';
        document.head.appendChild(viewport);
    }

    // 3. Set the content to match how mobile browsers render desktop sites
    // We set a fixed desktop width and allow user zooming.
    viewport.setAttribute('content', 'width=1024, initial-scale=0.25, minimum-scale=0.25, maximum-scale=5.0, user-scalable=yes');
}

document.addEventListener('click', function (event) {
    // Check if the clicked element is inside the search container
    const isDrugSearched = drugNameInput.contains(event.target);
    const isCcSearched = ccinput.contains(event.target);
    const isOeInput = oeinput.contains(event.target);
    const isAdvSearched = advinput.contains(event.target);
    const isAdviceSearched = adviceInput.contains(event.target);
    const isDoseSearched = doses.contains(event.target);

    if (!isDrugSearched) {
        // Clicked outside! Hide the list
        drugSuggestionList.style.display = 'none';
    }
    if (!isCcSearched) {
        // Clicked outside! Hide the list
        ccsuggestionList.style.display = 'none';
    }
    if (!isOeInput) {
        // Clicked outside! Hide the list
        // oeSuggestionList.style.display = 'none';
    }
    if (!isAdvSearched) {
        // Clicked outside! Hide the list
        invsuggestionList.style.display = 'none';
    }
    if (!isAdviceSearched) {
        // Clicked outside! Hide the list
        adviceSiggestionList.style.display = 'none';
    }
    if (!isDoseSearched) {
        // Clicked outside! Hide the list
        dosesList.style.display = 'none';
    }
});
