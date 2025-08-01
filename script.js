// Enhanced Pediatric Dose Calculator Logic
const medications = {
    paracetamol: {
        strengths: [
            { label: "120mg/5mL", value: "120" },
            { label: "250mg/5mL", value: "250" }
        ],
        dosing: [{ label: "10-15 mg/kg every 4-6 hours", min: 10, max: 15, frequency: "Q4-6H" }],
        defaultStrength: "250",
        maxDailyDose: 60, // mg/kg/day
        maxDoses: 4, // per 24 hours
        ageBasedDoses: {
            '2-5': '2.5-5mL every 4-6 hours',
            '6-12': '5-10mL every 4-6 hours',
            '12+': '10-20mL every 4-6 hours'
        }
    },
    amoxClav: {
        strengths: [
            { label: "125mg+31.25mg/5mL (ES)", value: "125" },
            { label: "200mg+28.5mg/5mL (228)", value: "200" },
            { label: "250mg+62.5mg/5mL (312)", value: "250" },
            { label: "400mg+57mg/5mL (457)", value: "400" },
            { label: "600mg+42.9mg/5mL (XR)", value: "600" }
        ],
        dosing: [
            { label: "25-45 mg/kg/day BID (standard)", min: 12.5, max: 22.5, frequency: "BID" },
            { label: "80-90 mg/kg/day BID (high-dose)", min: 40, max: 45, frequency: "BID" },
            { label: "30 mg/kg/day BID (infants <3 months)", min: 15, max: 15, frequency: "BID" }
        ],
        maxClavulanate: 6.4, // mg/kg/day
        ageBasedDoses: {
            '2-5': '2.5-5mL BID',
            '6-12': '5-10mL BID',
            '12+': '10-15mL BID'
        }
    },
    azithromycin: {
        strengths: [{ label: "200mg/5mL", value: "200" }],
        dosing: [
            { label: "Day 1: 10mg/kg, then 5mg/kg/day", min: 10, max: 10, frequency: "OD" },
            { label: "12mg/kg/day for 5 days", min: 12, max: 12, frequency: "OD" },
            { label: "Single dose 30mg/kg (otitis media)", min: 30, max: 30, frequency: "Single" }
        ],
        maxDay1: 500, // mg
        maxSubsequent: 250, // mg
        ageBasedDoses: {
            '2-5': '2.5mL OD for 3-5 days',
            '6-12': '5mL OD for 3-5 days',
            '12+': '10mL OD for 3-5 days'
        }
    },
    erythromycin: {
        strengths: [
            { label: "200mg/5mL", value: "200" },
            { label: "400mg/5mL", value: "400" }
        ],
        dosing: [
            { label: "30-50 mg/kg/day TDS", min: 10, max: 16.67, frequency: "TDS" },
            { label: "30-50 mg/kg/day QID", min: 7.5, max: 12.5, frequency: "QID" }
        ],
        maxDailyDose: 4000, // mg/day
        ageBasedDoses: {
            '2-5': '2.5mL TDS-QID',
            '6-12': '5mL TDS-QID',
            '12+': '10mL TDS-QID'
        }
    },
    cephalexin: {
        strengths: [{ label: "250mg/5mL", value: "250" }],
        dosing: [
            { label: "25-50 mg/kg/day QID (mild-moderate)", min: 6.25, max: 12.5, frequency: "QID" },
            { label: "50-100 mg/kg/day TID (severe)", min: 16.67, max: 33.33, frequency: "TID" },
            { label: "25-50 mg/kg/day BID", min: 12.5, max: 25, frequency: "BID" }
        ],
        maxDailyDose: 4000, // mg/day
        ageBasedDoses: {
            '2-5': '2.5-5mL BID-QID',
            '6-12': '5-10mL BID-QID',
            '12+': '10-15mL BID-QID'
        }
    },
    prednisolone: {
        strengths: [{ label: "5mg/5mL", value: "5" }],
        dosing: [
            { label: "1-2 mg/kg/day OD", min: 1, max: 2, frequency: "OD" },
            { label: "1-2 mg/kg/day BID", min: 0.5, max: 1, frequency: "BID" }
        ],
        maxDailyDose: 60, // mg/day
        warning: "Dosing is highly individualized. Consult healthcare professional.",
        ageBasedDoses: {
            '2-5': '2.5-5mL OD-BID',
            '6-12': '5-10mL OD-BID',
            '12+': '10-15mL OD-BID'
        }
    },
    // Age-based medications from the original custom list
    tussidex: {
        name: "Tussidex (Dextromethorphan)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    coughEn: {
        name: "Cough-EN (Diphenhydramine)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    benadryl: {
        name: "Benadryl (Diphenhydramine)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    dexcophan: {
        name: "Dexcophan (Dextromethorphan)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    sedilix: {
        name: "Sedilix (Promethazine)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    bisolvon: {
        name: "Bisolvon (Bromhexine)",
        ageBasedDoses: {
            '2-5': '2.5mL QDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    piriton: {
        name: "Piriton (Chlorpheniramine)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    cetirizine: {
        name: "Cetirizine (Zyrtec)",
        ageBasedDoses: {
            '2-5': '2.5mL OD',
            '6-12': '5mL OD',
            '12+': '10mL OD'
        }
    },
    actifed: {
        name: "Actifed (Triprolidine)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    },
    salmodil: {
        name: "Salmodil (Salbutamol)",
        ageBasedDoses: {
            '2-5': '2.5mL TDS',
            '6-12': '5mL TDS',
            '12+': '10mL TDS'
        }
    }
};

// Custom medications storage
let customMeds = JSON.parse(localStorage.getItem('customMeds')) || {};

// Shared Functions
function showError(elementId, message) {
    const errorDiv = document.getElementById(elementId);
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    setTimeout(() => errorDiv.style.display = 'none', 5000);
}

function handleKeyDown(e) {
    if (e.key === 'Enter') calculateDose();
}

// Weight-Dose Calculator Functions
function quickSelect(med) {
    document.getElementById('medication').value = med;
    updateStrengthOptions();
}

function updateStrengthOptions() {
    const med = document.getElementById('medication').value;
    const strengthSelect = document.getElementById('strength');
    const dosingSelect = document.getElementById('dosing');

    strengthSelect.innerHTML = '';
    dosingSelect.innerHTML = '';

    if (med && medications[med] && medications[med].strengths) {
        medications[med].strengths.forEach(str => {
            const option = document.createElement('option');
            option.value = str.value;
            option.textContent = str.label;
            strengthSelect.appendChild(option);
        });

        medications[med].dosing.forEach((dose, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = dose.label;
            dosingSelect.appendChild(option);
        });

        if (medications[med].defaultStrength) {
            strengthSelect.value = medications[med].defaultStrength;
        }
        dosingSelect.selectedIndex = 0;

        document.getElementById('strengthContainer').classList.remove('hidden');
        document.getElementById('dosingContainer').classList.remove('hidden');
    } else {
        document.getElementById('strengthContainer').classList.add('hidden');
        document.getElementById('dosingContainer').classList.add('hidden');
    }
}

function calculateDose() {
    const weight = parseFloat(document.getElementById('weight').value);
    const med = document.getElementById('medication').value;
    const age = document.querySelector('input[name="age"]:checked')?.value;

    if (!med) {
        showError('error1', 'Please select a medication');
        return;
    }

    // Check if we have weight or age input
    const hasWeight = weight && weight >= 3 && weight <= 100;
    const hasAge = age;

    if (!hasWeight && !hasAge) {
        showError('error1', 'Please enter weight (3-100kg) or select age group');
        return;
    }

    let resultHTML = '';

    // Priority: Weight-based calculation if weight is provided
    if (hasWeight && medications[med] && medications[med].strengths) {
        resultHTML = calculateWeightBasedDose(med, weight);
    } else if (hasAge && medications[med] && medications[med].ageBasedDoses) {
        resultHTML = calculateAgeBasedDose(med, age);
    } else if (hasAge && customMeds[med]) {
        resultHTML = calculateCustomMedDose(med, age);
    } else {
        showError('error1', 'Selected medication does not support the chosen calculation method');
        return;
    }

    // Add general disclaimer
    resultHTML += '<br><br><small><strong>Disclaimer:</strong> These calculations are for informational purposes only. Always consult a healthcare professional before administering medication.</small>';

    document.getElementById('result1').innerHTML = resultHTML;
    document.getElementById('result1').style.display = 'block';
    document.getElementById('error1').style.display = 'none';
}

function calculateWeightBasedDose(med, weight) {
    const strength = parseFloat(document.getElementById('strength').value);
    const dosingIndex = document.getElementById('dosing').selectedIndex;
    
    if (isNaN(strength) || dosingIndex === -1) {
        showError('error1', 'Please select strength and dosing options');
        return '';
    }

    const doseInfo = medications[med].dosing[dosingIndex];
    let resultHTML = `<strong>${medications[med].name || med.charAt(0).toUpperCase() + med.slice(1)} - Weight-based Dosing:</strong><br>`;

    if (med === 'azithromycin') {
        if (dosingIndex === 0) {
            const day1Dose = Math.min(10 * weight, medications[med].maxDay1 || 500);
            const days2to5Dose = Math.min(5 * weight, medications[med].maxSubsequent || 250);
            const day1Volume = (day1Dose * 5) / strength;
            const days2to5Volume = (days2to5Dose * 5) / strength;

            resultHTML += `Day 1: ${day1Dose.toFixed(1)} mg (${day1Volume.toFixed(1)} mL)<br>`;
            resultHTML += `Days 2-5: ${days2to5Dose.toFixed(1)} mg (${days2to5Volume.toFixed(1)} mL)`;
        } else if (dosingIndex === 2) {
            const singleDose = Math.min(30 * weight, medications[med].maxDay1 || 500);
            const singleVolume = (singleDose * 5) / strength;
            resultHTML += `Single dose: ${singleDose.toFixed(1)} mg (${singleVolume.toFixed(1)} mL)`;
        } else {
            const dailyDose = Math.min(12 * weight, medications[med].maxDay1 || 500);
            const dailyVolume = (dailyDose * 5) / strength;
            resultHTML += `${dailyDose.toFixed(1)} mg (${dailyVolume.toFixed(1)} mL) daily for 5 days`;
        }
    } else {
        const minDose = doseInfo.min * weight;
        const maxDose = doseInfo.max * weight;
        const minVolume = (minDose * 5) / strength;
        const maxVolume = (maxDose * 5) / strength;

        resultHTML += `${minDose.toFixed(1)}-${maxDose.toFixed(1)} mg ${doseInfo.frequency}<br>`;
        resultHTML += `(${minVolume.toFixed(1)}-${maxVolume.toFixed(1)} mL per dose)`;

        // Add safety warnings
        if (medications[med].maxDailyDose) {
            const maxDaily = medications[med].maxDailyDose;
            if (typeof maxDaily === 'number') {
                if (maxDaily < 100) { // Assume mg/kg/day
                    resultHTML += `<br><small>Max daily dose: ${(maxDaily * weight).toFixed(1)} mg</small>`;
                } else { // Assume mg/day
                    resultHTML += `<br><small>Max daily dose: ${maxDaily} mg</small>`;
                }
            }
        }

        if (medications[med].maxDoses) {
            resultHTML += `<br><small>Max ${medications[med].maxDoses} doses in 24 hours</small>`;
        }
    }

    if (medications[med].warning) {
        resultHTML += `<br><br><small><strong>Warning:</strong> ${medications[med].warning}</small>`;
    }

    return resultHTML;
}

function calculateAgeBasedDose(med, age) {
    const medData = medications[med];
    const dose = medData.ageBasedDoses[age];
    
    let resultHTML = `<strong>${medData.name || med.charAt(0).toUpperCase() + med.slice(1)} - Age-based Dosing:</strong><br>`;
    resultHTML += `Recommended dose: ${dose}`;

    if (medData.warning) {
        resultHTML += `<br><br><small><strong>Warning:</strong> ${medData.warning}</small>`;
    }

    return resultHTML;
}

function calculateCustomMedDose(med, age) {
    const medData = customMeds[med];
    const dose = medData.doses[age];
    
    let resultHTML = `<strong>${medData.name} - Age-based Dosing:</strong><br>`;
    resultHTML += `Recommended dose: ${dose}`;

    return resultHTML;
}

// Custom Medication Manager Functions
function toggleMedicationBox() {
    document.getElementById('medicationBox').classList.toggle('hidden');
    displayCustomMeds();
}

function saveCustomMedication() {
    const name = document.getElementById('newMedName').value.trim();
    const dose2_5 = document.getElementById('dose2-5').value.trim();
    const dose6_12 = document.getElementById('dose6-12').value.trim();
    const dose12Plus = document.getElementById('dose12+').value.trim();

    if (!name || !dose2_5 || !dose6_12 || !dose12Plus) {
        alert('Please fill all medication details');
        return;
    }

    const key = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    customMeds[key] = {
        name: name,
        doses: { '2-5': dose2_5, '6-12': dose6_12, '12+': dose12Plus }
    };
    
    localStorage.setItem('customMeds', JSON.stringify(customMeds));
    
    // Clear form
    document.getElementById('newMedName').value = '';
    document.getElementById('dose2-5').value = '';
    document.getElementById('dose6-12').value = '';
    document.getElementById('dose12+').value = '';
    
    displayCustomMeds();
    alert('Custom medication saved successfully!');
}

function displayCustomMeds() {
    const container = document.getElementById('customMedsList');
    if (!container) return;

    container.innerHTML = '';
    
    if (Object.keys(customMeds).length === 0) {
        container.innerHTML = '<p style="color: #666; font-style: italic;">No custom medications saved yet.</p>';
        return;
    }

    const title = document.createElement('h3');
    title.textContent = 'Saved Custom Medications:';
    title.style.marginTop = '20px';
    title.style.marginBottom = '10px';
    container.appendChild(title);

    Object.entries(customMeds).forEach(([key, med]) => {
        const medDiv = document.createElement('div');
        medDiv.style.padding = '10px';
        medDiv.style.border = '1px solid #ddd';
        medDiv.style.borderRadius = '8px';
        medDiv.style.marginBottom = '10px';
        medDiv.style.backgroundColor = '#f9f9f9';

        medDiv.innerHTML = `
            <strong>${med.name}</strong><br>
            <small>2-5 years: ${med.doses['2-5']}</small><br>
            <small>6-12 years: ${med.doses['6-12']}</small><br>
            <small>12+ years: ${med.doses['12+']}</small><br>
            <button onclick="deleteCustomMed('${key}')" style="margin-top: 5px; padding: 5px 10px; background: #d32f2f; color: white; border: none; border-radius: 4px; cursor: pointer;">Delete</button>
        `;
        
        container.appendChild(medDiv);
    });
}

function deleteCustomMed(key) {
    if (confirm('Are you sure you want to delete this medication?')) {
        delete customMeds[key];
        localStorage.setItem('customMeds', JSON.stringify(customMeds));
        displayCustomMeds();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    updateStrengthOptions();
    displayCustomMeds();
});

