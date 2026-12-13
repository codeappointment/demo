import { initializeApp } from "firebase/app";
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification, sendPasswordResetEmail, deleteUser } from "firebase/auth";
import { setPersistence, browserSessionPersistence } from "firebase/auth";
import firebase from "firebase/compat/app";
import "firebase/firestore";
import { getFirestore, collection, query, where, addDoc, setDoc, doc, updateDoc, getDoc, getDocs, deleteDoc, deleteField } from "firebase/firestore";
import { getStorage, ref as storageRef, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";

import { app } from './firebaseAuth.js';
import { signInWithGoogle } from './signin.js';
import { map } from "firebase/firestore/pipelines";


const auth = getAuth(app);
const db = getFirestore(app)
const storage = getStorage(app);
let documentReference;
let userID;
let userDataExists = false;
let activeElement = null;
let activeHeaderEditor = null;
let forgotPassClicked = false;

// signin
const signinBtn = document.getElementById('signinBtn');

// header left section
const doctorName = document.getElementById('doctorName');
const qualification = document.getElementById('qualification');
const affiliation = document.getElementById('affiliation');
const BMDC = document.getElementById('BMDC');

// patient section
const patientName = document.getElementById('patientName');
const age = document.getElementById('age');
const weight = document.getElementById('weight');
const ageUnits = document.querySelectorAll('input[name="ageUnit"]');
const gender = document.getElementById('gender');
const date = document.getElementById('date');
const phone = document.getElementById('phone');
const diagnosis = document.getElementById('diagnosis');

// signature
const signatureBox = document.getElementById('signatureBox');
const signaturePlaceholder = document.getElementById('signaturePlaceholder');
const signatureImage = document.getElementById('signatureImage');
const signatureInput = document.getElementById('signatureInput');
const signatureDelete = document.getElementById('signatureDelete');
const signatureDate = document.getElementById('signatureDate');
signatureDate.hidden = true;

// Keep the non-editable date under the signature in sync with the prescription date.
function syncSignatureDate() {
    signatureDate.textContent = date.textContent;
}
syncSignatureDate();
new MutationObserver(syncSignatureDate).observe(date, {
    childList: true,
    characterData: true,
    subtree: true
});

// header center section 

const specialist = document.getElementById('specialist');

// header right section
const hospitalName = document.getElementById('hospitalName');
const address = document.getElementById('address');
const schedule = document.getElementById('schedule');
const contact = document.getElementById('contact');

// edit item popup layout
const dialog = document.getElementById('myPopup');
const confirmBtn = document.getElementById('confirmBtn');
const label = document.getElementById('label');
const inputField = document.getElementById('popupInput');
const cancelBtn = document.getElementById('cancelButn');
const alertModal = document.getElementById('signinAlert');

// mail pass signup ui popup
const emailPassModal = document.getElementById('loginContainer');
const signinTab = document.getElementById('signinTab');
const signupTab = document.getElementById('signupTab');
const emailInput = document.getElementById('emailInput');
const passInput = document.getElementById('passInput');
const passConfirmInput = document.getElementById('passConfirmInput');
const passAlert = document.getElementById('passAlert');
const submitBtn = document.getElementById('submitBtn');
const btnText = document.getElementById('btnText');
const googleSigninBtn = document.getElementById('googleSigninBtn')
const closeModalBtn = document.getElementById('closeModalBtn')
const forgotPass = document.getElementById('forgotPass')

// signin alert popup
const alertLabel = document.getElementById('label');
const cancel = document.getElementById('cancel');
const signin = document.getElementById('signin');

// email verify reload popup
const verifyReloadModal = document.getElementById('verifyReloadModal');
const reloadText = document.getElementById('reloadText');
const reload = document.getElementById('reload');
const deleteUserBtn = document.getElementById('delete')

// druglist
const drugList = document.getElementById('rxList');

// print and download
const downloadBtn = document.getElementById('download');
const printBtn = document.getElementById('print');

// template
const saveTemplateBtn = document.getElementById('saveTemplateBtn');
const templateList = document.getElementById('templateList');
const savedHolder = document.getElementById('savedHolder');

//searchRxList 
const searchRxHolder = document.getElementById('searchRxHolder')
const searchRxList = document.getElementById('searchRxList')
const searchInput = document.getElementById('searchInput')
const searchBtn = document.getElementById('searchBtn')

// loading dialogue
const loadingContainer = document.getElementById('loadingContainer');
const loadingText = document.getElementById('loadingText');

// header controller
const divider = document.getElementById('divider');
const hideHeader = document.getElementById('hideHeader');
const hidePatientRow = document.getElementById('hidePatientRow');

const prescriptionheader = document.getElementById('header');
const patientRow = document.getElementById('patientRow');
const headerHeightIncrease = document.getElementById('increase');
const headerHeightDecrease = document.getElementById('decrease');
const headerHeightLabel = document.getElementById('headerHeightValue');
const saveSetting = document.getElementById('saveSetting');
let loadedHeaderState = prescriptionheader.style.visibility || 'visible';
let loadedHeaderHeight = divider.style.marginTop || '0';
let newHeaderState = loadedHeaderState;
let newHeaderHeight = loadedHeaderHeight;
let hidden = false;
const hideComplaint = document.getElementById('hideComplaint');
const hideDivider = document.getElementById('hideDivider');
const leftColumn = document.querySelector('.column-left');
const complaintWidthIncrease = document.getElementById('increaseComplaintWidth');
const complaintWidthDecrease = document.getElementById('decreaseComplaintWidth');
const complaintWidthLabel = document.getElementById('complaintWidthValue');
let loadedComplaintState = leftColumn.style.visibility || 'visible';
let newComplaintState = loadedComplaintState;
let complaintHidden = loadedComplaintState === 'hidden';
let complaintWidthMm = leftColumn ? leftColumn.getBoundingClientRect().width * 25.4 / 96 : 0;
let loadedComplaintWidth = complaintWidthMm;
let isSignUp = false;

setPersistence(auth, browserSessionPersistence);

onAuthStateChanged(auth, (user) => {
    if (user) {
        checkSession();
        // User is signed in, see docs for a list of available properties
        // https://firebase.google.com/docs/reference/js/auth.user
        const uid = user.uid;
        // authenticateFromEmail()
        const doctorName = document.getElementById('doctorName')
        // doctorName.innerText = user.displayName;
        userID = auth.currentUser.email
        documentReference = doc(db, "users", userID);

        if (user.emailVerified) {
            searchRxHolder.style.visibility = 'visible'
            getUserDocument(userID);
            getTemplate(userID);
            signinBtn.innerText = 'Sign out'
            signinBtn.style.background = 'red'
        } else {
            if (!isSignUp) // if not checked, createUser() calls onAuthStateChanged and popup funcion changes
                emailVerifyPopUp(userID) // only to invoke when user did not verify mail and accidentally reloads page
        }

    } else {
        // User is signed out
        basicText();
        signinBtn.innerText = 'Sign in'
        signinBtn.style.background = '#00900c'
    }
});

async function checkSession() {
    fetch('/check-session')
        .then(response => {
            // console.log(response.status);
            // console.log(response.ok);
            // if (!response.ok) {
            //     console.log('session expired');
            // } else {
            //     console.log('session live');
            // }
        });
}


async function getUserDocument(userID) {
    // 1. Create a reference to the specific document

    try {
        // 2. Fetch the document snapshot
        const documentSnapshot = await getDoc(documentReference);

        // 3. Check if the document exists before reading it
        if (documentSnapshot.exists()) {
            userDataExists = true;
            // console.log("Document data:", documentSnapshot.data());

            // Accessing specific fields:
            const userData = documentSnapshot.data();

            const doctor_name = userData.doctorName;
            if (doctor_name)
                doctorName.innerText = doctor_name;
            else doctorName.innerText = 'Click to add doctor name';

            const doctor_qualification = userData.qualification;
            if (doctor_qualification)
                qualification.innerText = doctor_qualification;
            else qualification.innerText = 'Click to add degrees';


            const doctor_affiliation = userData.affiliation;
            if (doctor_affiliation)
                affiliation.innerText = doctor_affiliation;
            else affiliation.innerText = 'Click to add current job and designation';

            const doctor_bmdc = userData.BMDC;
            if (doctor_bmdc)
                BMDC.innerText = doctor_bmdc;
            else BMDC.innerText = 'Click to add BMDC no.';

            const doctor_speciality = userData.specialist;
            if (doctor_speciality)
                specialist.innerText = doctor_speciality;
            else specialist.innerText = 'Click to add your speciality';

            const hospital_name = userData.hospitalName;
            if (hospital_name)
                hospitalName.innerText = hospital_name;
            else hospitalName.innerText = 'Click to add hospital/chamber name';

            const hospital_address = userData.address;
            if (hospital_address)
                address.innerText = hospital_address;
            else address.innerText = 'Click to add chamber address';

            const chamber_schedule = userData.schedule;
            if (chamber_schedule)
                schedule.innerText = chamber_schedule;
            else schedule.innerText = 'Click to add chamber schedule';

            const contact_no = userData.contact;
            if (contact_no)
                contact.innerText = contact_no;
            else contact.innerText = 'Click to add contact no.';

            setSignature(userData.signature || '');

            loadedHeaderState = userData.headerstate || 'visible';
            loadedHeaderHeight = userData.headerHeight || 0;
            newHeaderState = loadedHeaderState;

            if (loadedHeaderState === 'visible') {
                hidden = true;

            } else {
                hidden = false;
            }
            // hidden boolean value is reversed to mimic click adjust hide button function
            headerHideUnhide();

            divider.style.visibility = loadedHeaderState;
            divider.style.marginTop = loadedHeaderHeight;
            newHeaderHeight = divider.style.marginTop || '0';
            loadedHeaderHeight = newHeaderHeight;
            updateHeaderHeightLabel();

            loadedComplaintState = userData.complaintState === 'hidden' ? 'hidden' : 'visible';
            newComplaintState = loadedComplaintState;
            complaintHidden = loadedComplaintState === 'hidden';
            setComplaintVisibility(complaintHidden);
            hideComplaint.innerText = complaintHidden ? 'Unhide Complaint' : 'Hide Complaint';

            if (userData.complaintWidth) {
                complaintWidthMm = Number(userData.complaintWidth);
            }
            applyComplaintWidth(complaintWidthMm);
            loadedComplaintWidth = complaintWidthMm;

        } else {
            userDataExists = false;
            // console.log("No such document found!");
            basicText();
            setSignature('');

        }
    } catch (error) {
        console.error("Error fetching document:", error);
    }
}

let signatureObjectUrl = null;

function setSignature(url) {
    if (signatureObjectUrl && signatureObjectUrl !== url) {
        URL.revokeObjectURL(signatureObjectUrl);
        signatureObjectUrl = null;
    }
    if (url && url.startsWith('blob:')) {
        signatureObjectUrl = url;
    }
    if (!url) {
        signatureImage.hidden = true;
        signatureImage.removeAttribute('src');
        signaturePlaceholder.hidden = false;
        signatureDelete.hidden = true;
        signatureDate.hidden = true;
        signatureBox.classList.remove('has-signature');
        return;
    }
    signatureImage.src = url;
    signatureImage.hidden = false;
    signaturePlaceholder.hidden = true;
    signatureDelete.hidden = false;
    signatureDate.hidden = false;
    signatureBox.classList.add('has-signature');
}

signatureBox.addEventListener('click', () => {
    if (!auth.currentUser) {
        alertModal.showModal();
        return;
    }
    signatureInput.click();
});

signatureBox.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        signatureBox.click();
    }
});

signatureDelete.addEventListener('click', (event) => {
    event.stopPropagation();
    const url = signatureImage.getAttribute('src');
    if (url) deleteAlert(url, 'signature', 'signature');
});

signatureInput.addEventListener('change', async () => {
    const file = signatureInput.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showSuccessToast('Please choose an image file !');
        signatureInput.value = '';
        return;
    }
    if (!auth.currentUser || !userID) {
        alertModal.showModal();
        signatureInput.value = '';
        return;
    }

    // Show the chosen photo in the box immediately, then upload silently.
    signatureObjectUrl = URL.createObjectURL(file);
    setSignature(signatureObjectUrl);

    try {
        const extension = (file.name.split('.').pop() || 'png').toLowerCase();
        const signatureReference = storageRef(storage, `signatures/${userID}/signature.${extension}`);
        await uploadBytes(signatureReference, file);
        const url = await getDownloadURL(signatureReference);
        await setDoc(documentReference, { signature: url }, { merge: true });
        setSignature(url);
        showSuccessToast('Signature saved !');
    } catch (error) {
        console.error('Signature upload failed:', error);
        showSuccessToast('Signature upload failed !');
    } finally {
        signatureInput.value = '';
    }
});

function getFormattedRxList(rx, searchPrescription) {

    if (searchPrescription) drugList.innerHTML = ''
    Object.keys(rx).forEach(key => {
        const rxArray = rx[key];
        // const htmlOutput = formatRxData(rxArray);
        const items = document.createElement('li');
        // items.textContent = 'some text';
        drugList.append(items);

        const drugName = document.createElement('strong')
        drugName.innerHTML = rxArray[0].replace(/×/g, '');

        const span = document.createElement('span');
        span.innerHTML = "\u00d7";

        const dose = document.createElement('div');
        dose.classList.add('kalpurush');
        dose.innerHTML = rxArray[1];

        items.appendChild(drugName)
            .appendChild(span);
        items.appendChild(dose);
        drugList.append(items)

        drugList.style.display = 'block'

    });
}

async function getformattedInvestigationList(inv, searchPrescription) {
    const investigationList = document.getElementById('advList');
    if (searchPrescription)
        investigationList.innerHTML = ''
    Object.keys(inv).forEach(key => {
        const invArray = inv[key];
        // const htmlOutput = formatRxData(rxArray);
        const items = document.createElement('li');
        // items.textContent = 'some text';
        investigationList.append(items);

        // add check box
        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = true;
        checkbox.textContent = invArray;
        items.appendChild(checkbox);

        items.append(invArray);
        investigationList.prepend(items);

    });
}

async function getformattedAdviceList(adv, searchPrescription) {
    const adviceList = document.getElementById('adviceList');
    if (searchPrescription)
        adviceList.innerHTML = ''
    Object.keys(adv).forEach(key => {
        const advArray = adv[key];
        // const htmlOutput = formatRxData(rxArray);
        const items = document.createElement('li');
        // items.textContent = 'some text';
        adviceList.append(items);

        const span = document.createElement('span');
        span.innerHTML = "\u00d7";

        items.append(advArray);
        items.append(span);
        adviceList.prepend(items);

        adviceList.style.display = 'block'
    });
}

async function getformattedCCList(cc, searchPrescription) {
    const ccList = document.getElementById('ccList');
    if (searchPrescription)
        ccList.innerHTML = ''
    Object.keys(cc).forEach(key => {
        const advArray = cc[key];
        // const htmlOutput = formatRxData(rxArray);
        const items = document.createElement('li');
        // items.textContent = 'some text';
        ccList.append(items);

        const span = document.createElement('span');
        span.innerHTML = "\u00d7";

        items.append(advArray);
        items.append(span);
        ccList.prepend(items);

        ccList.style.display = 'block'
    });
}

async function getformattedOEist(oe, searchPrescription) {
    const oeList = document.getElementById('oeList');
    if (searchPrescription)
        oeList.innerHTML = ''
    Object.keys(oe).forEach(key => {
        const advArray = oe[key];
        // const htmlOutput = formatRxData(rxArray);
        const items = document.createElement('li');
        // items.textContent = 'some text';
        oeList.append(items);

        const span = document.createElement('span');
        span.innerHTML = "\u00d7";

        items.append(advArray);
        items.append(span);
        oeList.prepend(items);

        oeList.style.display = 'block'
    });
}

confirmBtn.addEventListener('click', () => {
    createUpdateData
});

// Attach header field editors
[
    [doctorName, 'Doctor name'],
    [qualification, 'Qualification'],
    [affiliation, 'Affiliation'],
    [BMDC, 'BMDC number'],
    [specialist, 'Specialist'],
    [hospitalName, 'Hospital name'],
    [address, 'Address'],
    [schedule, 'Schedule'],
    [contact, 'Contact']
].forEach(([field, labelText]) => {
    field.setAttribute('role', 'button');
    field.setAttribute('aria-expanded', 'false');
    field.tabIndex = 0;
    field.addEventListener('click', () => openHeaderFieldEditor(field, labelText));
    field.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openHeaderFieldEditor(field, labelText);
        }
    });
});

saveTemplateBtn.addEventListener('click', () => openModal(saveTemplateBtn, 'a name for this template'));

function openHeaderFieldEditor(field, labelText) {
    if (!auth.currentUser) {
        openModal(field, labelText);
        return;
    }

    if (activeHeaderEditor) {
        activeHeaderEditor.close(false);
    }

    const form = document.createElement('form');
    form.className = 'header-field-editor';
    form.setAttribute('aria-label', `Edit ${labelText}`);

    const input = document.createElement('input');
    input.type = 'text';
    input.value = field.innerText.includes('Click to add') ? '' : field.innerText;
    input.setAttribute('aria-label', labelText);
    input.required = true;

    const enterButton = document.createElement('button');
    enterButton.type = 'submit';
    enterButton.textContent = 'Enter';

    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'cancel-edit';
    cancelButton.textContent = 'Cancel';

    form.append(input, enterButton, cancelButton);
    field.after(form);
    field.hidden = true;
    field.setAttribute('aria-expanded', 'true');

    const closeEditor = (restoreFocus = true) => {
        field.hidden = false;
        field.setAttribute('aria-expanded', 'false');
        form.remove();
        if (activeHeaderEditor && activeHeaderEditor.form === form) {
            activeHeaderEditor = null;
        }
        if (restoreFocus) {
            field.focus();
        }
    };

    activeHeaderEditor = { form, close: closeEditor };
    form.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.stopPropagation();
        }
    });
    input.addEventListener('input', () => input.setCustomValidity(''));
    cancelButton.addEventListener('click', () => closeEditor());
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const value = input.value.trim();
        if (!value) {
            input.setCustomValidity(`Please enter ${labelText.toLowerCase()}.`);
            input.reportValidity();
            return;
        }

        field.innerText = value;
        closeEditor();
        createUpdateData(field, value);
    });
    input.focus();
}

function getAgeLabel() {
    const selectedUnit = document.querySelector('input[name="ageUnit"]:checked');
    return age.value ? `${age.value} ${selectedUnit ? selectedUnit.value : 'Y'}` : '';
}

function setAgeLabel(value) {
    const ageMatch = /^\s*(\d+)\s*(days?|d|months?|m|years?|y)?\s*$/i.exec(String(value || ''));
    age.value = ageMatch ? ageMatch[1] : '';

    const unit = ageMatch && ageMatch[2] ? ageMatch[2].charAt(0).toUpperCase() : 'Y';
    ageUnits.forEach((radio) => {
        radio.checked = radio.value === unit;
    });
}

function basicText() {
    doctorName.innerText = 'Click to add doctor name';

    qualification.innerText = 'Click to add degrees';
    affiliation.innerText = 'Click to add Current job and designation';
    BMDC.innerText = 'Click to add BMDC number';
    specialist.innerText = 'Click to add your Speciality';
    hospitalName.innerText = 'Click to add chamber/hospital name';
    address.innerText = 'Click to add chamber address';
    schedule.innerText = 'Click to add chamber schedule';
    contact.innerText = 'Click to add contact no,';
}

// Helper function to open modal
function openModal(element, labelText) {
    activeElement = element;
    label.innerText = 'Enter ' + labelText;
    if (element.innerText.includes('Click to add') ||
        element.innerText === 'Save Template') {
        inputField.value = '';
    } else {
        inputField.value = activeElement.innerText;
    }


    if (!auth.currentUser) {
        alertModal.showModal();
    } else
        dialog.showModal();
}

// top sign in
signinBtn.addEventListener('click', () => {


    if (!auth.currentUser) {
        // signInWithGoogle();
        emailPassModal.showModal();
    } else {
        auth.signOut()
        window.location.reload()
    }

});

// signin popup
signin.addEventListener('click', () => {
    // signInWithGoogle();
    emailPassModal.showModal()
    alertModal.close();
});


// signin popup
cancel.addEventListener('click', () => {

    alertModal.close();
});

searchBtn.onclick = () => {
    if (searchInput.value !== '') {
        const phone = searchInput.value;
        getRx(phone)
    }
}

function updateCancelPopUp() {
    const val = inputField.value;

    if (val === '') {
        switch (activeElement) {

            case doctorName: activeElement.innerText = 'Add your name';
                break;
            case qualification: activeElement.innerText = 'Add your basic and postgrad degree';
                break;
            case specialist: activeElement.innerText = 'Add your speciality';
                break;
            case affiliation: activeElement.innerText = 'Add your current work and designation';
                break;
            case BMDC: activeElement.innerText = 'Add your BMDC no.';
                break;
            case patientName: activeElement.innerText = 'Add patient name';
                break;
            case age: activeElement.innerText = 'Add patient age';
                break;
            case hospitalName: activeElement.innerText = 'Add your chamber name';
                break;
            case address: activeElement.innerText = 'Add your chamber address';
                break;
            case schedule: activeElement.innerText = 'Add schedule';
                break;
            case contact: activeElement.innerText = 'Add contact';
                break;
        }
    } else {
        if (activeElement !== saveTemplateBtn) // excluding text update of template button
            activeElement.innerText = val;
        if (auth.currentUser) {
            if (activeElement !== saveTemplateBtn) // exclude for updatDoc function call
                createUpdateData(activeElement, val);
            else saveTemplate(val)
        }

    }

};

confirmBtn.addEventListener('click', updateCancelPopUp);

cancelBtn.addEventListener('click', () => {

    dialog.close();
});


function createUpdateData(field, value) {

    let data;

    if (field === doctorName)
        data = { doctorName: value }
    if (field === qualification)
        data = { qualification: value }
    if (field === affiliation)
        data = { affiliation: value }
    if (field === BMDC)
        data = { BMDC: value }
    if (field === specialist)
        data = { specialist: value }
    if (field === hospitalName)
        data = { hospitalName: value }
    if (field === address)
        data = { address: value }
    if (field === schedule)
        data = { schedule: value }
    if (field === contact)
        data = { contact: value }

    if (userDataExists) {
        dialog.close();

        if (field !== age && field !== gender && field !== patientName && field !== saveTemplateBtn) {
            // for header content update
            loadingMsg('Submitting data...')
            updateDoc(documentReference, data)
                .then(() => {
                    loadingContainer.close();
                    getUserDocument(userID);
                    showSuccessToast('Data update success !')
                })
                .catch((error) => {
                    console.error("Error adding document: ", error);
                });

        }

    } else {
        dialog.close();

        // for header content update
        if (field !== age && field !== gender && field !== patientName && field !== saveTemplateBtn) {
            loadingMsg('Submitting data...')
            setDoc(documentReference, data)
                .then(() => {
                    loadingContainer.close();
                    getUserDocument(userID);
                })
                .catch((error) => {
                    console.error("Error adding document: ", error);
                });
        }
    }

}

downloadBtn.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();

    if (phone.value.trim() === '') {
        phone.classList.add('has-error')
        return;
    }

    resetAlert('download');
}, true);

phone.addEventListener('input', () => {
    phone.classList.remove('has-error')
});

searchInput.addEventListener('input', () => {

    searchRxList.innerHTML = ''
    searchRxList.classList.remove('templateList')
});


function savedPrescription(phoneNumber, { reload = false } = {}) {

    // Printing and downloading should work without an account. Only signed-in
    // users have a docID, so skip the EMR save instead of writing `undefined`
    // to Firestore (which used to throw on every download).
    if (!auth.currentUser || !userID) {
        return Promise.resolve(false);
    }

    const currentTimeMillis = `${Date.now()}` // Date.now().toString();
    const prescriptionReference = doc(db, 'prescription', currentTimeMillis);

    const ccItems = document.querySelectorAll('#ccList li');

    // 2. Map through them, grabbing only the text before the span
    const ccitemTexts = Array.from(ccItems).map(li => {
        // childNodes[0] gets the initial text node, .trim() cleans up whitespace
        return li.childNodes[0].textContent.trim();
    });

    const oeItems = document.querySelectorAll('#oeList li');
    const oeitemTexts = Array.from(oeItems).map(li => {
        const label = li.childNodes[0].textContent.trim();
        const input = li.querySelector('.oeinput');
        const value = input ? input.value.trim() : '';

        if (input && !value) return '';

        return `${label} ${value}`.trim();
    }).filter(Boolean);

    const invitems = document.querySelectorAll('#advList li');

    const invitemTexts = Array.from(invitems)
        .filter(li => {
            // 1. Find the checkbox inside this specific <li>
            const checkbox = li.querySelector('input[type="checkbox"]');

            // 2. Only keep this <li> if the checkbox exists AND is checked
            return checkbox && checkbox.checked;
        })
        .map(li => {
            // 3. Clone the node so we can safely remove the input element 
            // without messing up the actual webpage UI
            const clonedLi = li.cloneNode(true);
            const input = clonedLi.querySelector('input');
            if (input) input.remove(); // Remove the input HTML completely

            // 4. Return just the remaining text ("CBC")
            return clonedLi.textContent.trim();
        });

    const rxItems = document.querySelectorAll('#rxList li');


    const rxitemTexts = Array.from(rxItems).map(li => {
        const itemObject = {}; // Use a plain object instead of a Map

        for (let i = 0; i < li.children.length; i++) {
            itemObject[i] = li.children[i].textContent.replace(/×/g, '');
        }

        return itemObject;
    });

    // Now rxitemTexts is an array of plain objects: [{0: "text", 1: "text"}, {...}]
    // You can safely pass this to setDoc()

    const advItems = document.querySelectorAll('#adviceList li');
    const advItemTexts = Array.from(advItems).map(li => {
        return li.childNodes[0].textContent.trim();
    });
    const prescriptionData = {
        docID: userID,
        ph: phoneNumber,
        nam: patientName.value.trim(),
        ages: getAgeLabel(),
        wt: weight.value,
        gen: gender.querySelector('input[name="patientGender"]:checked')?.value || '',
        dat: date.innerText,
        cc: ccitemTexts,
        past: getPastHistoryItems(),
        oe: oeitemTexts,
        inv: invitemTexts,
        diag: diagnosis.value,
        rx: rxitemTexts,
        adv: advItemTexts,
    }

    return setDoc(prescriptionReference, prescriptionData)
        .then(() => {
            showSuccessToast('Prescription saved');
            if (reload) window.location.reload();
            return true;
        })
        .catch((error) => {
            console.error("Error saving prescription: ", error);
            return false;
        });
}


function saveTemplate(templateName) {

    loadingMsg('Saving template...')
    const currentTimeMillis = `${Date.now()}`
    const prescriptionReference = doc(db, 'template', currentTimeMillis);

    const invitems = document.querySelectorAll('#advList li');

    const invitemTexts = Array.from(invitems)
        .filter(li => {
            // 1. Find the checkbox inside this specific <li>
            const checkbox = li.querySelector('input[type="checkbox"]');

            // 2. Only keep this <li> if the checkbox exists AND is checked
            return checkbox && checkbox.checked;
        })
        .map(li => {
            // 3. Clone the node so we can safely remove the input element 
            // without messing up the actual webpage UI
            const clonedLi = li.cloneNode(true);
            const input = clonedLi.querySelector('input');
            if (input) input.remove(); // Remove the input HTML completely

            // 4. Return just the remaining text ("CBC")
            return clonedLi.textContent.trim();
        });

    const rxItems = document.querySelectorAll('#rxList li');


    const rxitemTexts = Array.from(rxItems).map(li => {
        const itemObject = {}; // Use a plain object instead of a Map

        for (let i = 0; i < li.children.length; i++) {
            itemObject[i] = li.children[i].textContent.replace(/×/g, '');
        }

        return itemObject;
    });

    const ccItems = document.querySelectorAll('#ccList li');


    const ccitemTexts = Array.from(ccItems).map(li => {
        return li.childNodes[0].textContent.trim();
    });

    const advItems = document.querySelectorAll('#adviceList li');
    const advItemTexts = Array.from(advItems).map(li => {
        return li.childNodes[0].textContent.trim();
    });
    const prescriptionData = {
        nam: templateName,
        docID: userID,
        inv: invitemTexts,
        rx: rxitemTexts,
        adv: advItemTexts,
        cc: ccitemTexts,
        past: getPastHistoryItems(),
    }

    dialog.close();
    setDoc(prescriptionReference, prescriptionData).then(() => {
        loadingContainer.close()
        getTemplate(userID)
        showSuccessToast('Template saved !')
    });
}

function getPastHistoryItems() {
    return Array.from(document.querySelectorAll('#pastHistoryList li'))
        .map((item) => item.childNodes[0].textContent.trim());
}

function setPastHistory(history = []) {
    const pastHistoryList = document.getElementById('pastHistoryList');
    pastHistoryList.replaceChildren();
    (Array.isArray(history) ? history : []).forEach((entry) => {
        if (typeof entry !== 'string' || entry.trim() === '') return;

        const item = document.createElement('li');
        item.append(document.createTextNode(entry));
        const removeButton = document.createElement('span');
        removeButton.innerHTML = '\u00d7';
        item.append(removeButton);
        pastHistoryList.append(item);
    });
}

let increased = false;


hideHeader.addEventListener('click', () => {

    headerHideUnhide();
    headerStateChangeObserver();
});

let patientRowHidden = false;

hidePatientRow.addEventListener('click', () => {
    patientRowHidden = !patientRowHidden;
    patientRow.style.visibility = patientRowHidden ? 'hidden' : 'visible';
    hidePatientRow.innerText = patientRowHidden ? 'Unhide Patient Row' : 'Hide Patient Row';
});

// Hide only the complaint content so the column divider line stays visible.
function setComplaintVisibility(isHidden) {
    if (!leftColumn) return;
    leftColumn.style.visibility = 'visible';
    Array.from(leftColumn.children).forEach((child) => {
        child.style.visibility = isHidden ? 'hidden' : 'visible';
    });
}

hideComplaint.addEventListener('click', () => {

    complaintHidden = !complaintHidden;
    setComplaintVisibility(complaintHidden);
    hideComplaint.innerText = complaintHidden ? 'Unhide Complaint' : 'Hide Complaint';
    complaintStateChangeObserver();
});

let dividerLineHidden = false;

hideDivider.addEventListener('click', () => {
    dividerLineHidden = !dividerLineHidden;
    leftColumn.classList.toggle('divider-hidden', dividerLineHidden);
    hideDivider.innerText = dividerLineHidden ? 'Unhide Divider' : 'Hide Divider';
});


headerHeightIncrease.addEventListener('click', () => {

    // 1. Get the current numeric value
    let currentHeight = parseFloat(divider.style.marginTop) || 0;

    // 2. Increment and apply back with the unit
    divider.style.marginTop = `${++currentHeight}mm`;

    headerHeightChangeObserver();
});

headerHeightDecrease.addEventListener('click', () => {

    // 1. Get the current numeric value
    let currentHeight = parseFloat(divider.style.marginTop) || 0;

    // 2. Increment and apply back with the unit
    divider.style.marginTop = `${--currentHeight}mm`;

    headerHeightChangeObserver();
});

complaintWidthIncrease.addEventListener('click', () => {
    complaintWidthMm += 1;
    applyComplaintWidth(complaintWidthMm);
    complaintWidthChangeObserver();
});

complaintWidthDecrease.addEventListener('click', () => {
    complaintWidthMm = Math.max(1, complaintWidthMm - 1);
    applyComplaintWidth(complaintWidthMm);
    complaintWidthChangeObserver();
});


function headerStateChangeObserver() {
    newHeaderState = prescriptionheader.style.visibility || 'visible';
    updateSaveSettingVisibility();
}

function headerHeightChangeObserver() {
    newHeaderHeight = divider.style.marginTop || '0';
    updateHeaderHeightLabel();
    updateSaveSettingVisibility();
}

function getHeaderHeightMm() {
    // 1mm = 96px / 25.4 in CSS
    const headerHeightPx = prescriptionheader.offsetHeight;
    const headerHeightMm = headerHeightPx * 25.4 / 96;
    const extraMarginMm = parseFloat(divider.style.marginTop) || 0;
    return Math.round(headerHeightMm + extraMarginMm);
}

function updateHeaderHeightLabel() {
    if (!headerHeightLabel) return;
    headerHeightLabel.innerText = `${getHeaderHeightMm()} mm`;
}

const headerResizeObserver = new ResizeObserver(() => updateHeaderHeightLabel());
headerResizeObserver.observe(prescriptionheader);
updateHeaderHeightLabel();

function applyComplaintWidth(widthMm) {
    if (!leftColumn) return;
    // override the 40% max-width so the width can grow/shrink in mm
    leftColumn.style.width = `${widthMm}mm`;
    leftColumn.style.maxWidth = 'none';
    leftColumn.style.flexShrink = '0';
    if (complaintWidthLabel)
        complaintWidthLabel.innerText = `${Math.round(widthMm)} mm`;
}

function complaintWidthChangeObserver() {
    updateSaveSettingVisibility();
}

function complaintStateChangeObserver() {
    newComplaintState = complaintHidden ? 'hidden' : 'visible';
    updateSaveSettingVisibility();
}

function updateSaveSettingVisibility() {
    const hasChanges = loadedHeaderState !== newHeaderState
        || loadedHeaderHeight !== newHeaderHeight
        || loadedComplaintState !== newComplaintState
        || Math.round(loadedComplaintWidth) !== Math.round(complaintWidthMm);

    saveSetting.style.visibility = hasChanges ? 'visible' : 'hidden';
}

applyComplaintWidth(complaintWidthMm);

function headerHideUnhide() {
    if (!hidden) {
        prescriptionheader.style.visibility = 'hidden'
        divider.style.visibility = 'hidden'
        hidden = true;
        hideHeader.innerText = 'Unhide header'
    } else {
        prescriptionheader.style.visibility = 'visible'
        divider.style.visibility = 'visible'
        hidden = false
        hideHeader.innerText = 'Hide header'
    }
}

saveSetting.addEventListener('click', () => {
    if (auth.currentUser) {
        const headerData = {
            headerstate: newHeaderState,
            headerHeight: newHeaderHeight,
            complaintWidth: Math.round(complaintWidthMm),
            complaintState: newComplaintState
        }

        saveSetting.disabled = true;
        updateDoc(documentReference, headerData).then(() => {
            loadedHeaderState = headerData.headerstate;
            loadedHeaderHeight = headerData.headerHeight;
            loadedComplaintWidth = headerData.complaintWidth;
            loadedComplaintState = headerData.complaintState;
            saveSetting.disabled = false;
            updateSaveSettingVisibility();
        }).catch((error) => {
            console.error('Error saving settings:', error);
            saveSetting.disabled = false;
            updateSaveSettingVisibility();
        });
    } else { alertModal.showModal() }
})

async function getRx(phone) {
    loadingMsg('Loading prescription...')
    const myPrescriptions = query(collection(db, "prescription"),
        where("docID", "==", userID), where("ph", "==", phone));

    const querySnapshot = await getDocs(myPrescriptions);
    if (!querySnapshot.empty) {
        searchRxList.innerHTML = ''
        querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            // console.log(doc.id, " => ", doc.data());
            const formattedDate = new Intl.DateTimeFormat('en-GB', {
                day: '2-digit',
                month: '2-digit',
                year: '2-digit'
            }).format(Number(doc.id));

            const listItems = document.createElement('li');
            const nameChild = document.createElement('div');
            const span = document.createElement('span');
            span.innerHTML = " \u00d7";
            span.dataset.timesmap = doc.id;

            nameChild.classList.add('selectable');
            nameChild.innerHTML = formattedDate;
            nameChild.dataset.timesmap = doc.id;
            listItems.appendChild(nameChild).appendChild(span);
            searchRxList.classList.add('templateList')
            searchRxList.classList.add('searchRxList')
            searchRxList.append(listItems);
            loadingContainer.close();
        });
    } else {
        showSuccessToast('No record found!')
        loadingContainer.close();
    }
}

async function getTemplate(userID) {

    const myPrescriptions = query(collection(db, "template"),
        where("docID", "==", userID));

    const querySnapshot = await getDocs(myPrescriptions);
    templateList.innerHTML = '';
    if (!querySnapshot.empty) {
        savedHolder.style.visibility = 'visible'
        querySnapshot.forEach((doc) => {
            // doc.data() is never undefined for query doc snapshots
            // console.log(doc.id, " => ", doc.data());

            const listItems = document.createElement('li');
            const nameChild = document.createElement('div');
            const span = document.createElement('span');
            span.innerHTML = " \u00d7";
            span.dataset.timesmap = doc.id;

            nameChild.classList.add('selectable');
            nameChild.innerHTML = doc.data().nam;
            nameChild.dataset.timesmap = doc.id;
            listItems.appendChild(nameChild).appendChild(span);
            templateList.classList.add('templateList')
            templateList.append(listItems);

            loadingContainer.close();
        });
    } else {
        savedHolder.style.visibility = 'hidden';
        loadingContainer.close();
    }
}

templateList.addEventListener('click', function (e) {
    const li = e.target.closest('li');
    const documentName = li.textContent.replace(/×/g, '').trim(); // if not replaced, takes × as part of document name
    const timesmap = e.target.dataset.timesmap;
    if (e.target.tagName !== "SPAN") {
        getTemplateData(timesmap);
    } else {
        deleteAlert(timesmap, documentName);
    }

});

searchRxList.addEventListener('click', function (e) {
    const li = e.target.closest('li');
    const documentName = li ? li.textContent.replace(/×/g, '').trim() : '';
    const timesmap = e.target.dataset.timesmap;

    if (e.target.tagName === "SPAN") {
        deleteAlert(timesmap, documentName, 'prescription');
    } else {
        getSavedPrescription(timesmap)
    }

});

printBtn.addEventListener('click', () => {

    const phoneNumber = phone.value;
    if (phoneNumber !== '') {
        // const oldTitle = document.title;
        resetAlert('print');
    } else {
        phone.classList.add('has-error')
    }

});

function resetAlert(action = 'print') {
    const deleteAlert = document.getElementById('deleteAlert');
    const labelText = document.getElementById('labelText');
    const cancelDel = document.getElementById('cancelDel');
    const deleteBtn = document.getElementById('deleteBtn');
    deleteBtn.innerText = action === 'download' ? 'Save and Download' : 'Save and Print';

    labelText.innerHTML = 'This will save the prescription and reset the page for next patient';
    deleteAlert.showModal();

    deleteBtn.onclick = () => {
        const phoneNumber = phone.value;
        deleteAlert.close();

        if (action === 'download') {
            document.dispatchEvent(new CustomEvent('prescription:download', {
                detail: {
                    onComplete: (downloaded) => {
                        if (downloaded) {
                            savedPrescription(phoneNumber, { reload: true });
                        }
                    }
                }
            }));
            return;
        }

        window.print();
        savedPrescription(phoneNumber, { reload: true });
    };
    cancelDel.onclick = () => {
        deleteAlert.close();
    };

}
function deleteAlert(timesmap, documentName, documentType = 'template') {
    const deleteAlert = document.getElementById('deleteAlert');
    const labelText = document.getElementById('labelText');
    const cancelDel = document.getElementById('cancelDel');
    const deleteBtn = document.getElementById('deleteBtn');
    const isPrescription = documentType === 'prescription';
    const isSignature = documentType === 'signature';

    labelText.innerHTML = isSignature
        ? 'Delete signature?'
        : (isPrescription ? 'Delete prescription ' : 'Delete template ') + '<strong>' + documentName + '</strong>?';
    if (isSignature) deleteBtn.innerText = 'Delete';
    deleteAlert.showModal();

    deleteBtn.onclick = () => {
        deleteAlert.close();
        if (isSignature) removeSignature(timesmap);
        else if (isPrescription) removePrescription(timesmap);
        else removeTemplate(timesmap);
    };
    cancelDel.onclick = () => {
        deleteAlert.close();
    };

}

async function removeTemplate(templateName) {

    const templateReference = doc(db, "template", templateName);
    loadingMsg('Deleting template...')
    deleteDoc(templateReference)
        .then(() => {
            loadingContainer.close()
            getTemplate(userID);
            // console.log('deleted');
            showSuccessToast('Template deleted !');
        });
}

async function removePrescription(timesmap) {

    const prescriptionReference = doc(db, "prescription", timesmap);
    loadingMsg('Deleting prescription...')
    deleteDoc(prescriptionReference)
        .then(() => {
            loadingContainer.close()
            getRx(searchInput.value);
            showSuccessToast('Prescription deleted !');
        });
}

async function removeSignature(url) {
    loadingMsg('Deleting signature...')
    try {
        // Delete the image from Firebase Storage using its download URL.
        await deleteObject(storageRef(storage, url));
        // Remove the field from users/<user id> (keeps the rest of the profile).
        await updateDoc(documentReference, { signature: deleteField() });
        setSignature('');
        showSuccessToast('Signature deleted !');
    } catch (error) {
        console.error('Signature delete failed:', error);
        showSuccessToast('Signature delete failed !');
    } finally {
        loadingContainer.close();
    }
}

async function getTemplateData(timesmap) {
    loadingMsg('Loading template...');
    const templateReference = doc(db, "template", timesmap

    )

    const documentSnapshot = await getDoc(templateReference);

    if (documentSnapshot.exists()) {

        const userData = documentSnapshot.data();
        const rx = userData.rx;
        const inv = userData.inv;
        const adv = userData.adv;
        const cc = userData.cc;
        setPastHistory(userData.past || []);
        getFormattedRxList(rx, true);
        getformattedInvestigationList(inv, true);
        getformattedAdviceList(adv, true);
        getformattedCCList(cc, true)
        loadingContainer.close();
    } else {

    }
}

async function getSavedPrescription(timesmap) {
    loadingMsg('Loading prescription...');
    const templateReference = doc(db, "prescription", timesmap)

    const documentSnapshot = await getDoc(templateReference);

    if (documentSnapshot.exists()) {

        const userData = documentSnapshot.data();
        const rx = userData.rx;
        const inv = userData.inv;
        const adv = userData.adv;
        const cc = userData.cc;
        const oe = userData.oe;
        setPastHistory(userData.past || []);

        const dates = userData.dat;
        date.innerText = dates;

        patientName.value = userData.nam || '';
        setAgeLabel(userData.ages);

        weight.value = userData.wt || '';

        const sex = userData.gen;
        gender.querySelectorAll('input[name="patientGender"]').forEach((input) => {
            input.checked = input.value.toLowerCase() === String(sex || '').toLowerCase();
        });

        if (typeof window.refreshPatientFieldDisplays === 'function') {
            window.refreshPatientFieldDisplays();
        }

        const diag = userData.diag;
        diagnosis.value = diag;

        getFormattedRxList(rx, true);
        getformattedInvestigationList(inv, true);
        getformattedAdviceList(adv, true);
        getformattedCCList(cc, true);
        getformattedOEist(oe, true);
        loadingContainer.close()
    } else {

    }
}

function showSuccessToast(message) {
    const container = document.getElementById('toast-container');

    // Create toast element
    const toast = document.createElement('div');
    if (message.includes('delete')) toast.style.background = "red"
    if (message.includes('No record')) toast.style.background = "red"
    toast.className = 'toast';
    toast.innerText = message;

    // Append to container
    container.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        // Wait for the slide-out animation to finish before removing from DOM
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

function showLoadingToast(message) {
    const container = document.getElementById('toast-container');

    // Create toast element
    const toast = document.createElement('div');
    if (message.includes('delete')) toast.style.background = "red"
    toast.className = 'toast';
    toast.innerText = message;

    // Append to container
    container.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.classList.add('fade-out');
        // Wait for the slide-out animation to finish before removing from DOM
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

function loadingMsg(message) {
    loadingText.innerHTML = '<strong>' + message + '</strong>'
    loadingContainer.showModal();
}

// firebase email pass function

signinTab.onclick = () => {
    passConfirmInput.style.visibility = 'hidden'
    btnText.innerText = 'Sign in'
    signinTab.classList.add('active')
    signupTab.classList.remove('active')
    document.getElementById('headerText').innerText = 'Sign in'
    isSignUp = false;
};

signupTab.onclick = () => {
    passConfirmInput.style.visibility = 'visible'
    btnText.innerText = 'Submit'
    signupTab.classList.add('active')
    signinTab.classList.remove('active')
    document.getElementById('headerText').innerText = 'Sign Up'
    isSignUp = true
};

document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
    }
});

submitBtn.onclick = () => {
    getCredentials()

    // createUsers or login from sign in credential
}

passConfirmInput.addEventListener('input', function () {
    passAlert.style.visibility = 'hidden'
    passConfirmInput.style.background = '#ececec'
});

passInput.addEventListener('input', function () {
    passAlert.style.visibility = 'hidden'
    passInput.style.background = '#ececec'
});

emailInput.addEventListener('input', function () {
    passAlert.style.visibility = 'hidden'
    emailInput.style.background = '#ececec'
});

googleSigninBtn.onclick = () => {
    signInWithGoogle()
    emailPassModal.close()
}

closeModalBtn.onclick = () => {
    emailPassModal.close();
    emailPassModalReset();
}

forgotPass.onclick = () => {
    forgotPassClicked = true;
    passInput.style.display = 'none'
    passConfirmInput.style.display = 'none'
    googleSigninBtn.style.display = 'none'
    signinTab.style.display = 'none'
    signupTab.style.display = 'none'
    document.getElementById('dividerLogin').style.display = 'none'
    document.getElementById('headerText').innerText = 'Enter your email'
    forgotPass.style.display = 'none'
    btnText.innerText = 'Send password reset link';
    if (forgotPassClicked) {// this will prevent sending pass reset mail when try to login
        submitBtn.onclick = () => {
            submitBtn.classList.add('loading');
            const emailForPassReset = emailInput.value;
            const validEmail = validateEmail(emailForPassReset)
            if (validEmail) {
                forgotPassClicked = false;
                sendPasswordResetEmail(auth, emailForPassReset)
                    .then(() => {
                        submitBtn.classList.remove('loading');
                        emailPassModalReset()
                        emailPassModal.close()
                        verifyReloadModal.showModal()
                        reloadText.innerHTML = 'An email with reset link hase been sent to <b>' + emailForPassReset + '</b>. Open your email'
                        deleteUserBtn.style.display = 'none'
                        reload.innerText = 'OK'
                        reload.onclick = () => {
                            window.location.reload()
                        }
                    })
                    .catch((error) => {
                        const errorCode = error.code;
                        const errorMessage = error.message;
                        console.log(errorMessage)
                        // ..
                    });
            } else {
                emailInput.style.backgroundColor = '#ffb5b5'
            }
        }
    }
}

function emailPassModalReset() {
    forgotPassClicked = false;
    isSignUp = false;
    emailInput.style.background = '#ececec'
    passInput.style.background = '#ececec'
    passConfirmInput.style.background = '#ececec'
    emailInput.value = ''
    passInput.value = ''
    passConfirmInput.value = ''
    passInput.style.display = 'block'
    passConfirmInput.style.display = 'block'
    googleSigninBtn.style.display = 'block'
    signinTab.style.display = 'block'
    signupTab.style.display = 'block'
    document.getElementById('dividerLogin').style.display = 'block'

    forgotPass.style.display = 'block'
    if (isSignUp) {
        document.getElementById('headerText').innerText = 'Sign Up'
        btnText.innerText = 'Submit'
    } else {
        document.getElementById('headerText').innerText = 'Sign in'
        btnText.innerText = 'Sign in'
    }
    passAlert.style.visibility = 'hidden'
    submitBtn.onclick = () => {
        getCredentials()

        // createUsers or login from sign in credential
    }
}

function validateEmail(email) {
    // Standard regular expression pattern for emails
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Returns true if the email matches the pattern, false if it doesn't
    return emailPattern.test(email);
}

// sign in with email paas or google sign in 
async function getCredentials() {

    const userEmail = emailInput.value;
    const userPass = passInput.value;
    const userPassConfirm = passConfirmInput.value;

    if (isSignUp) {

        // match confirm password
        const validEmail = validateEmail(emailInput.value);
        if (!validEmail) {
            emailInput.style.background = '#facaca'
            passAlert.innerText = 'Enter valid Email'
            passAlert.style.visibility = 'visible'
        } else if (emailInput.value !== '' && passInput.value !== '' && passConfirmInput.value !== '') {
            if (userPass !== userPassConfirm) {
                passConfirmInput.style.background = '#facaca'
                passAlert.style.visibility = 'visible'
                submitBtn.classList.remove('loading');
                btnText.innerText = "Submit";
            } else {
                // create new user
                submitBtn.classList.add('loading');

                // 2. Change the text to show active progress
                btnText.innerText = "Signing In...";
                createUser(userEmail, userPass)
            }
        } else {
            if (emailInput.value === '') emailInput.style.background = '#facaca'
            if (passInput.value === '') passInput.style.background = '#facaca'
            if (passConfirmInput.value === '') passConfirmInput.style.background = '#facaca'
        }
    } else {

        // login with existing user
        const validEmail = validateEmail(emailInput.value);
        if (!validEmail) {
            emailInput.style.background = '#facaca'
            passAlert.innerText = 'Enter valid Email'
            passAlert.style.visibility = 'visible'
        } else if (emailInput.value !== '' && passInput.value !== '') {
            submitBtn.classList.add('loading');

            // 2. Change the text to show active progress
            btnText.innerText = "Signing In...";
            loginUser(userEmail, userPass)
        } else {
            if (emailInput.value === '') emailInput.style.background = '#facaca'
            if (passInput.value === '') passInput.style.background = '#facaca'
        }

    }

}

async function createUser(email, password) {

    createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;

            // console.log(user.email)

            emailPassModal.close();
            verifyReloadModal.showModal();
            reloadText.innerHTML = 'An email with verification link has been sent to <b>' + user.email + '</b>. ' + ' Click the verification link. After verification success, reload this page.'

            sendEmailVerification(auth.currentUser)
                .then(() => {

                    deleteUserBtn.onclick = () => {
                        deleteUserBtn.classList.add('loading')
                        deleteUser(auth.currentUser)

                            .then(() => {
                                deleteUserBtn.classList.remove('loading')
                                verifyReloadModal.close()
                                window.location.reload()
                            })
                            .catch((error) => {
                                deleteUserBtn.classList.remove('loading')
                                auth.signOut()
                                verifyReloadModal.close()
                                console.error("Error deleting user:", error.message);
                            });
                    }
                    reload.onclick = () => {
                        reload.classList.add('loading')
                        user.reload().then(() => {
                            if (user.emailVerified) {
                                window.location.reload();
                            } else {
                                reloadText.innerText = 'You haven\'t clicked the verification link sent to your email!'
                                reloadText.style.color = 'red'
                                reload.classList.remove('loading')
                            }
                        })

                    }
                });
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            passAlert.style.visibility = 'visible'
            passAlert.innerText = errorMessage
            submitBtn.classList.remove('loading')
            btnText.innerText = 'Submit'
        });
}

function emailVerifyPopUp(email) {
    verifyReloadModal.showModal();
    reloadText.innerHTML = '<b>' + email + '</b>' + ' is not verified'
    reload.innerText = 'Send verification email'

    deleteUserBtn.onclick = () => {
        deleteUserBtn.classList.add('loading')
        deleteUser(auth.currentUser)

            .then(() => {
                deleteUserBtn.classList.remove('loading')
                verifyReloadModal.close()
                window.location.reload()
            })
            .catch((error) => {
                deleteUserBtn.classList.remove('loading')
                auth.signOut()
                verifyReloadModal.close()
            });
    }
    reload.onclick = () => {
        reload.classList.add('loading')
        sendEmailVerification(auth.currentUser)
            .then(() => {
                reload.innerText = 'Reload page'
                reloadText.innerHTML = 'An email with verification link has been sent to <b>' + auth.currentUser.email + '</b>. Click the verification link. After verification success, reload this page.'
                reload.classList.remove('loading')
                reload.onclick = () => {
                    reload.classList.add('loading')
                    auth.currentUser.reload().then(() => {
                        if (auth.currentUser.emailVerified) {
                            window.location.reload();
                        } else {
                            reloadText.innerText = 'You haven\'t clicked the verification link sent to your email!'
                            reloadText.style.color = 'red'
                            reload.classList.remove('loading')
                        }
                    })
                }
            })
    }
}

async function loginUser(email, password) {
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            // Signed up 
            const user = userCredential.user;

            // console.log(user.email)
            emailPassModal.close()
            getUserDocument()
            // ...
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;
            passAlert.style.visibility = 'visible'
            passAlert.innerText = 'Email or password did not match'
            submitBtn.classList.remove('loading')
            btnText.innerText = 'Sign in'
        });
}

