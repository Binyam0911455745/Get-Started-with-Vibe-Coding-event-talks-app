const talks = [
    {
        title: "The Future of Artificial Intelligence",
        speakers: ["Dr. Evelyn Reed"],
        categories: ["AI", "Machine Learning"],
        duration: 60,
        description: "A deep dive into the latest advancements in AI and what to expect in the coming years."
    },
    {
        title: "Modern Web Development with WebAssembly",
        speakers: ["John Doe", "Jane Smith"],
        categories: ["Web", "Performance"],
        duration: 60,
        description: "Exploring how WebAssembly is changing the landscape of web development, enabling near-native performance in the browser."
    },
    {
        title: "Cloud-Native Security Best Practices",
        speakers: ["Sam Wilson"],
        categories: ["Cloud", "Security"],
        duration: 60,
        description: "Learn how to secure your cloud-native applications and infrastructure from common threats."
    },
    {
        title: "The Rise of Serverless Architectures",
        speakers: ["Maria Garcia"],
        categories: ["Cloud", "Serverless"],
        duration: 60,
        description: "An introduction to serverless computing and how it can help you build scalable and cost-effective applications."
    },
    {
        title: "Data Science for Developers",
        speakers: ["Dr. Kenji Tanaka"],
        categories: ["Data Science", "Python"],
        duration: 60,
        description: "A practical guide for developers on how to get started with data science and machine learning."
    },
    {
        title: "Quantum Computing: The Next Frontier",
        speakers: ["Dr. Olivia Chen", "Dr. Ben Carter"],
        categories: ["Quantum", "AI"],
        duration: 60,
        description: "A look into the exciting world of quantum computing and its potential to revolutionize industries."
    }
];

function formatTime(date) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function generateSchedule(filter = "") {
    const scheduleContainer = document.getElementById('schedule-container');
    scheduleContainer.innerHTML = '';
    let currentTime = new Date();
    currentTime.setHours(10, 0, 0, 0);

    let talkCounter = 0;

    talks.forEach((talk, index) => {
        const filteredOut = filter && !talk.categories.some(cat => cat.toLowerCase().includes(filter.toLowerCase()));

        if (!filteredOut) {
            if (talkCounter === 3) {
                const lunchBreakDiv = document.createElement('div');
                lunchBreakDiv.className = 'break';
                const lunchStart = new Date(currentTime.getTime());
                const lunchEnd = new Date(currentTime.getTime() + 60 * 60 * 1000);
                lunchBreakDiv.innerHTML = `<h3>Lunch Break</h3><p>${formatTime(lunchStart)} - ${formatTime(lunchEnd)}</p>`;
                scheduleContainer.appendChild(lunchBreakDiv);
                currentTime.setMinutes(currentTime.getMinutes() + 60);
            }

            const talkDiv = document.createElement('div');
            talkDiv.className = 'talk';

            const startTime = new Date(currentTime.getTime());
            const endTime = new Date(currentTime.getTime() + talk.duration * 60 * 1000);

            talkDiv.innerHTML = `
                <div class="time">${formatTime(startTime)} - ${formatTime(endTime)}</div>
                <h2>${talk.title}</h2>
                <div class="speakers">By: ${talk.speakers.join(', ')}</div>
                <p>${talk.description}</p>
                <div class="categories">
                    ${talk.categories.map(cat => `<span class="category">${cat}</span>`).join('')}
                </div>
            `;
            scheduleContainer.appendChild(talkDiv);

            currentTime.setMinutes(currentTime.getMinutes() + talk.duration + 10);
            talkCounter++;
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    generateSchedule();
    const searchBar = document.getElementById('search-bar');
    searchBar.addEventListener('keyup', () => {
        generateSchedule(searchBar.value);
    });
});
