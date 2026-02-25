const yearsInput = document.getElementById("years");
const monthsInput = document.getElementById("months");
const daysInput = document.getElementById("days");
const resultElement = document.getElementById("result");

function calculateBirthDate() {
    const rawValues = [yearsInput.value, monthsInput.value, daysInput.value];
    if (rawValues.some((value) => value.trim() === "")) {
        resultElement.textContent = "Please enter valid non-negative values.";
        return;
    }

    const [years, months, days] = rawValues.map((value) => Number(value));
    if ([years, months, days].some((value) => !Number.isInteger(value) || value < 0)) {
        resultElement.textContent = "Please enter valid non-negative values.";
        return;
    }

    let birthDate = new Date();
    birthDate.setHours(12, 0, 0, 0);
    birthDate = subtractDays(birthDate, days);
    birthDate = subtractMonths(birthDate, months);
    birthDate = subtractYears(birthDate, years);

    resultElement.textContent = `Estimated date of birth: ${formatDate(birthDate)}`;
}

function subtractYears(date, years) {
    const year = date.getFullYear() - years;
    const month = date.getMonth();
    const day = Math.min(date.getDate(), getDaysInMonth(year, month));
    return new Date(year, month, day);
}

function subtractMonths(date, months) {
    const totalMonths = date.getFullYear() * 12 + date.getMonth() - months;
    const year = Math.floor(totalMonths / 12);
    const month = ((totalMonths % 12) + 12) % 12;
    const day = Math.min(date.getDate(), getDaysInMonth(year, month));
    return new Date(year, month, day);
}

function subtractDays(date, days) {
    const updatedDate = new Date(date);
    updatedDate.setDate(updatedDate.getDate() - days);
    return updatedDate;
}

function getDaysInMonth(year, monthIndex) {
    return new Date(year, monthIndex + 1, 0).getDate();
}

function formatDate(date) {
    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
}
