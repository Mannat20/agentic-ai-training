
// ============================================
// 1. GITHUB CONFIGURATION
// ============================================

const CONFIG = {
    owner: "Mannat20",

    // Use the repository name shown in your GitHub URL.
    repo: "agentic-ai-training",

    branch: "main",

    targetDays: 30
};

const API =
    `https://api.github.com/repos/${CONFIG.owner}/${CONFIG.repo}`;

// ============================================
// 2. APPLICATION STATE
// ============================================

let entries = [];
let selectedDay = null;
let activeFile = "README.md";

// ============================================
// 3. GITHUB API
// ============================================

async function fetchGitHub(url) {

    const response = await fetch(url, {
        headers: {
            Accept: "application/vnd.github+json"
        },
        cache: "no-store"
    });

    if (response.status === 404) {
        throw new Error(
            "Repository or branch not found. Check CONFIG."
        );
    }

    if (response.status === 403) {
        throw new Error(
            "GitHub API rate limit reached. Try again later."
        );
    }

    if (!response.ok) {
        throw new Error(
            `GitHub error: ${response.status}`
        );
    }

    return response.json();
}

// ============================================
// 4. IDENTIFY DAY FOLDERS
// ============================================

function getDayNumber(folderName) {

    const match = folderName.match(
        /^day[\s_-]*(\d+)$/i
    );

    return match ? Number(match[1]) : null;
}

// ============================================
// 5. EXTRACT FILE INFORMATION
// ============================================

function extractTitle(markdown, fallback) {

    const match = markdown.match(
        /^#\s+(.+)$/m
    );

    return match ? match[1].trim() : fallback;
}

function extractDate(markdown) {

    const match = markdown.match(
        /^\s*\*\*Date:\*\*\s*(.+)$/mi
    );

    return match ? match[1].trim() : "";
}

async function fetchRawFile(path) {

    const url =
        `https://raw.githubusercontent.com/${CONFIG.owner}/${CONFIG.repo}/${CONFIG.branch}/${path.split("/").map(encodeURIComponent).join("/")}`;

    const response = await fetch(url, {
        cache: "no-store"
    });

    return response.ok ? response.text() : "";
}

// ============================================
// 6. LOAD DAILY CONTENT FROM GITHUB
// ============================================

async function loadEntries() {

    const status = document.getElementById("syncStatus");

    status.textContent =
        "Fetching your diary directly from GitHub...";

    const tree = await fetchGitHub(
        `${API}/git/trees/${encodeURIComponent(CONFIG.branch)}?recursive=1`
    );

    if (!Array.isArray(tree.tree)) {
        throw new Error("Unable to read GitHub repository files.");
    }

    const days = new Map();

    // Find README.md and Notes.md at the root of each Day folder.
    for (const file of tree.tree) {

        if (file.type !== "blob") continue;

        const match = file.path.match(
            /^(Day[\s_-]*\d+)\/(README\.md|Notes\.md)$/i
        );

        if (!match) continue;

        const folder = match[1];
        const filename = match[2].toLowerCase();

        if (!days.has(folder)) {
            days.set(folder, {
                number: getDayNumber(folder),
                folder,
                readmePath: null,
                notesPath: null
            });
        }

        const day = days.get(folder);

        if (filename === "readme.md") {
            day.readmePath = file.path;
        }

        if (filename === "notes.md") {
            day.notesPath = file.path;
        }
    }

    const folders = [...days.values()]
        .sort((a, b) => a.number - b.number);

    const loaded = await Promise.all(
        folders.map(async day => {

            const [readme, notes] = await Promise.all([

                day.readmePath
                    ? fetchRawFile(day.readmePath)
                    : Promise.resolve(""),

                day.notesPath
                    ? fetchRawFile(day.notesPath)
                    : Promise.resolve("")
            ]);

            if (!readme.trim() && !notes.trim()) {
                return null;
            }

            const source = readme || notes;

            return {
                ...day,
                readme,
                notes,
                title: extractTitle(
                    source,
                    `Day ${day.number}`
                ),
                date: extractDate(source),

                githubURL:
                    `https://github.com/${CONFIG.owner}/${CONFIG.repo}/tree/${CONFIG.branch}/${encodeURIComponent(day.folder)}`
            };
        })
    );

    entries = loaded.filter(Boolean);

    if (!entries.length) {
        throw new Error(
            "No Day folders containing README.md or Notes.md were found."
        );
    }

    updateDashboard();
    renderDayList();

    // Automatically open the latest entry.
    const latest = [...entries].sort(
        (a, b) => b.number - a.number
    )[0];

    if (
        !selectedDay ||
        !entries.some(e => e.number === selectedDay.number)
    ) {
        selectDay(latest.number);
    } else {
        selectDay(selectedDay.number);
    }

    status.textContent =
        `Successfully synced ${entries.length} days from GitHub · ${new Date().toLocaleTimeString()}`;
}

// ============================================
// 7. DASHBOARD STATISTICS
// ============================================

function updateDashboard() {

    const total = entries.length;

    const percentage = Math.min(
        100,
        Math.round((total / CONFIG.targetDays) * 100)
    );

    document.getElementById("totalDays").textContent =
        total;

    document.getElementById("completedDays").textContent =
        total;

    document.getElementById("progress").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";
}

// ============================================
// 8. SEARCH AND SORT
// ============================================


function getFilteredEntries() {

    const query = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const sort = document.getElementById("sortSelect")
        .value;

    const filtered = entries.filter(entry => {

        const content =
            `${entry.title} ${entry.readme} ${entry.notes}`;

        return content.toLowerCase().includes(query);
    });

    // Always sort numerically by Day number.
    filtered.sort((a, b) => {

        return sort === "newest"
            ? a.number - b.number
            : b.number - a.number;

    });

    return filtered;
}


// ============================================
// 9. SAFE HTML TEXT
// ============================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// ============================================
// 10. DISPLAY DAY LIST
// ============================================

function renderDayList() {

    const container =
        document.getElementById("dayList");

    const list = getFilteredEntries();

    if (!list.length) {
        container.textContent =
            "No matching entries found.";
        return;
    }

    container.innerHTML = list.map(entry => `

        <button
            class="day-button ${
                selectedDay?.number === entry.number
                    ? "active"
                    : ""
            }"
            data-day="${entry.number}"
        >

            <strong>Day ${entry.number}</strong>

            <small>${escapeHTML(entry.title)}</small>

        </button>

    `).join("");

    container.querySelectorAll("[data-day]")
        .forEach(button => {

            button.addEventListener("click", () => {

                selectDay(
                    Number(button.dataset.day)
                );

            });

        });
}

// ============================================
// 11. SELECT A DAY
// ============================================

function selectDay(number) {

    selectedDay = entries.find(
        entry => entry.number === number
    );

    if (!selectedDay) return;

    activeFile = selectedDay.readme
        ? "README.md"
        : "Notes.md";

    renderDayList();
    renderContent();
}

// ============================================
// 12. DISPLAY README AND NOTES
// ============================================

function renderContent() {

    const entry = selectedDay;

    if (!entry) return;

    const hasReadme = Boolean(entry.readme.trim());
    const hasNotes = Boolean(entry.notes.trim());

    const markdown =
        activeFile === "README.md"
            ? entry.readme
            : entry.notes;

    const html = marked.parse(
        markdown || "No content available."
    );

    const safeHTML = DOMPurify.sanitize(html);

    const reader =
        document.getElementById("reader");

    reader.innerHTML = `

        <h2>${escapeHTML(entry.title)}</h2>

        <div class="reader-meta">
            Day ${entry.number}
            ${entry.date ? " | " + escapeHTML(entry.date) : ""}
        </div>

        <div class="tabs">

            ${hasReadme ? `

                <button
                    class="tab ${
                        activeFile === "README.md" ? "active" : ""
                    }"
                    data-file="README.md"
                >
                    README
                </button>

            ` : ""}

            ${hasNotes ? `

                <button
                    class="tab ${
                        activeFile === "Notes.md" ? "active" : ""
                    }"
                    data-file="Notes.md"
                >
                    Detailed Notes
                </button>

            ` : ""}

        </div>

        <div class="markdown">
            ${safeHTML}
        </div>

        <p style="margin-top:25px">
            <a href="${entry.githubURL}"
               target="_blank"
               rel="noopener noreferrer">
                View Original GitHub Entry ↗
            </a>
        </p>

    `;

    // README / Notes tab functionality.
    reader.querySelectorAll("[data-file]")
        .forEach(button => {

            button.addEventListener("click", () => {

                activeFile = button.dataset.file;

                renderContent();

            });

        });

    // Resolve relative images from the original Markdown file.
    reader.querySelectorAll(".markdown img")
        .forEach(img => {

            const src = img.getAttribute("src");

            if (
                src &&
                !/^(https?:|data:|\/)/i.test(src)
            ) {
                img.src =
                    `https://raw.githubusercontent.com/${CONFIG.owner}/${CONFIG.repo}/${CONFIG.branch}/${encodeURIComponent(entry.folder)}/${src.split("/").map(encodeURIComponent).join("/")}`;
            }

        });

    // Resolve relative Markdown links.
    reader.querySelectorAll(".markdown a")
        .forEach(link => {

            const href = link.getAttribute("href");

            if (
                href &&
                !/^(https?:|mailto:|#|\/)/i.test(href)
            ) {
                link.href =
                    `https://github.com/${CONFIG.owner}/${CONFIG.repo}/blob/${CONFIG.branch}/${encodeURIComponent(entry.folder)}/${href.split("/").map(encodeURIComponent).join("/")}`;
            }

            link.target = "_blank";
            link.rel = "noopener noreferrer";

        });
}

// ============================================
// 13. EVENT LISTENERS
// ============================================

document.getElementById("searchInput")
    .addEventListener("input", renderDayList);

document.getElementById("sortSelect")
    .addEventListener("change", renderDayList);

document.getElementById("refreshBtn")
    .addEventListener("click", async () => {

        const button =
            document.getElementById("refreshBtn");

        button.disabled = true;

        try {
            await loadEntries();
        } catch (error) {
            document.getElementById("syncStatus")
                .textContent = error.message;
        } finally {
            button.disabled = false;
        }

    });

// ============================================
// 14. GITHUB LINKS
// ============================================

const repositoryURL =
    `https://github.com/${CONFIG.owner}/${CONFIG.repo}`;

document.getElementById("githubLink").href =
    repositoryURL;

document.getElementById("footerGithub").href =
    repositoryURL;

// ============================================
// 15. INITIALIZE WEBSITE
// ============================================

loadEntries().catch(error => {

    document.getElementById("syncStatus")
        .textContent = error.message;

    document.getElementById("dayList")
        .textContent = error.message;

    document.getElementById("reader")
        .textContent = "Unable to load your training diary.";

});
