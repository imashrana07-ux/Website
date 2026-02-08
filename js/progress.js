const form = document.getElementById("progress-form");
const totalPagesInput = document.getElementById("total-pages");
const pagesReadInput = document.getElementById("pages-read");
const dailySpeedInput = document.getElementById("daily-speed");

const progressBar = document.getElementById("progress-bar");
const percentageText = document.getElementById("percentage-completed");
const estimatedDaysText = document.getElementById("estimated-days");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const total = parseInt(totalPagesInput.value);
    const read = parseInt(pagesReadInput.value);
    const speed = parseInt(dailySpeedInput.value);

    if(read > total){
        alert("Pages read cannot exceed total pages.");
        return;
    }

    // Calculate percentage
    const percent = Math.round((read / total) * 100);
    progressBar.style.width = percent + "%";

    // Animate percentage counter
    let counter = 0;
    const interval = setInterval(() => {
        if(counter >= percent){
            clearInterval(interval);
        } else {
            counter++;
            percentageText.textContent = counter + "%";
        }
    }, 10);

    // Estimate finish time
    const remainingPages = total - read;
    const days = Math.ceil(remainingPages / speed);
    estimatedDaysText.textContent = `Estimated finish: ${days} day(s)`;

    // Save to localStorage
    const progressData = { total, read, speed, percent, days };
    localStorage.setItem("readingProgress", JSON.stringify(progressData));
});

// Load saved progress
window.addEventListener("load", () => {
    const saved = JSON.parse(localStorage.getItem("readingProgress"));
    if(saved){
        totalPagesInput.value = saved.total;
        pagesReadInput.value = saved.read;
        dailySpeedInput.value = saved.speed;

        progressBar.style.width = saved.percent + "%";
        percentageText.textContent = saved.percent + "%";
        estimatedDaysText.textContent = `Estimated finish: ${saved.days} day(s)`;
    }
});
