const finishRadios = document.querySelectorAll('input[name="finish"]');
const stainSection = document.getElementById('stainSection');
const estimateBtn = document.getElementById('estimateBtn');

finishRadios.forEach(radio => {
    radio.addEventListener('change', () => {

        if (radio.value === "Stain" && radio.checked) {
            stainSection.classList.remove('hidden');
        } else if (radio.value === "Natural" && radio.checked) {
            stainSection.classList.add('hidden');
        }
    });
});

estimateBtn.addEventListener('click', () => {

    const squareFootage =
        Number(document.getElementById('squareFootage').value);

    const condition =
        document.getElementById('condition').value;

    const finish =
        document.querySelector('input[name="finish"]:checked').value;

    let rate = 5.00;

    if (condition === "Excellent") {
        rate = 4.50;
    }
    else if (condition === "Good") {
        rate = 5.00;
    }
    else if (condition === "Fair") {
        rate = 5.50;
    }
    else if (condition === "Poor") {
        rate = 6.50;
    }

    if (finish === "Stain") {
        rate += 0.50;
    }

    const estimate = squareFootage * rate;

    document.getElementById('resultName').textContent =
        document.getElementById('customerName').value;

    document.getElementById('resultSqFt').textContent =
        squareFootage;

    document.getElementById('resultWood').textContent =
        document.getElementById('hardwoodType').value;

    document.getElementById('resultCondition').textContent =
        condition;

    document.getElementById('resultFinish').textContent =
        finish;

    document.getElementById('estimateCost').textContent =
        `$${estimate.toFixed(2)}`;
});