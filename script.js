const roadmap = [
    {
        day: "Day 1",
        week: 1,
        title: "Install Everything + Your First Program",
        focus: "Python, VS Code, interpreter, first input program",
        theory: "Python is interpreted: the Python interpreter reads and runs your code line by line. VS Code is the editor; Python is the engine.",
        code: `name = input("What's your name? ")
print(f"Hello, {name}! Welcome to coding.")`,
        mistakes: ["Forgetting the f before an f-string.", "Saving without the .py extension."],
        practice: "Ask for age too and print a full greeting."
    },
    {
        day: "Day 2",
        week: 1,
        title: "Git & GitHub",
        focus: "Version control, commits, pushing code",
        theory: "Git is a save-point system for code. GitHub backs up those save points online and shows your learning work publicly.",
        code: `git init
git add .
git commit -m "Day 1: hello world"
git push`,
        mistakes: ["Running git add . from the wrong folder.", "Using vague commit messages like update."],
        practice: "Push hello.py and confirm it appears on GitHub."
    },
    {
        day: "Day 3",
        week: 1,
        title: "Variables & Data Types",
        focus: "int, float, str, bool, type conversion",
        theory: "A variable is a named place for a value. Types matter because 5 + 5 and '5' + '5' behave differently.",
        code: `name = "Arjun"
age = 19
gpa = 8.5
is_student = True
print(f"{name} is {age} years old with a GPA of {gpa}")`,
        mistakes: ["Trying math on strings before converting.", "Starting variable names with numbers or spaces."],
        practice: "Create five variables about yourself and print one f-string."
    },
    {
        day: "Day 4",
        week: 1,
        title: "Operators + Calculator",
        focus: "Arithmetic, comparison, logic, calculator build",
        theory: "Operators do math, compare values, and combine true/false decisions. = assigns; == compares.",
        code: `num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))
op = input("Operation (+, -, *, /): ")

if op == "+":
    result = num1 + num2
elif op == "/":
    result = "Error" if num2 == 0 else num1 / num2
print(result)`,
        mistakes: ["Using = instead of ==.", "Forgetting division-by-zero checks."],
        practice: "Add a power option with **."
    },
    {
        day: "Day 5",
        week: 1,
        title: "Push + HackerRank",
        focus: "Daily Git workflow and active practice",
        theory: "Tutorials help you recognize code. Practice platforms train you to produce code.",
        code: `git add .
git commit -m "Day 4: simple calculator"
git push`,
        mistakes: ["Reading hints too early.", "Skipping the commit after finishing a build."],
        practice: "Solve one HackerRank Python Introduction problem."
    },
    {
        day: "Days 6-7",
        week: 1,
        title: "Revision Days",
        focus: "Spaced repetition and rebuilds",
        theory: "Revisiting concepts after a gap helps the basics stick. Revision days prevent shaky Week 3 foundations.",
        code: `# Rebuild calculator.py from memory`,
        mistakes: ["Looking at old code too quickly.", "Skipping revision because it feels easy."],
        practice: "Rebuild the calculator and solve one HackerRank problem each day."
    },
    {
        day: "Day 8",
        week: 2,
        title: "Conditionals",
        focus: "if, elif, else, odd/even checker",
        theory: "Python checks conditions from top to bottom and runs only one matching block. Indentation is part of the syntax.",
        code: `age = int(input("Enter your age: "))
if age < 13:
    print("Child")
elif age < 20:
    print("Teenager")
else:
    print("Adult")`,
        mistakes: ["Inconsistent indentation.", "Forgetting the colon after if, elif, or else."],
        practice: "Print Positive, Negative, or Zero based on input."
    },
    {
        day: "Day 9",
        week: 2,
        title: "Nested Conditions + Grader",
        focus: "Nested if logic and pass/fail grading",
        theory: "A nested conditional is an if inside another if. Use it when an inner decision only matters after an outer condition is true.",
        code: `marks = int(input("Enter your marks: "))
if marks >= 35:
    if marks >= 90:
        print("Pass - Grade A")
    elif marks >= 75:
        print("Pass - Grade B")
    else:
        print("Pass - Grade C")
else:
    print("Fail")`,
        mistakes: ["Over-nesting until the program is hard to read."],
        practice: "Add a Grade D category between 35 and 50."
    },
    {
        day: "Day 10",
        week: 2,
        title: "For Loops + range()",
        focus: "Counting loops, strings, lists, multiplication table",
        theory: "Use for loops when you know what sequence or collection you want to repeat over. range stops before its end value.",
        code: `num = int(input("Enter a number: "))
for i in range(1, 11):
    print(f"{num} x {i} = {num * i}")`,
        mistakes: ["Expecting range(1, 10) to include 10.", "Forgetting the loop colon and indentation."],
        practice: "Print only even numbers between 1 and 50."
    },
    {
        day: "Day 11",
        week: 2,
        title: "While Loops",
        focus: "while, break, continue, unknown repetitions",
        theory: "Use while when you repeat until a condition changes and you do not know the number of tries beforehand.",
        code: `count = 1
while count <= 5:
    print(count)
    count += 1`,
        mistakes: ["Forgetting to update the loop variable and creating an infinite loop."],
        practice: "Keep asking for a password until the user types python123."
    },
    {
        day: "Day 12",
        week: 2,
        title: "Nested Loops + Push",
        focus: "Patterns, grids, Git checkpoint",
        theory: "For every step of the outer loop, the inner loop runs completely. This is the basis for tables and grids.",
        code: `for i in range(1, 6):
    for j in range(i):
        print("*", end="")
    print()`,
        mistakes: ["Putting the newline print inside the wrong loop.", "Forgetting to push the week."],
        practice: "Modify the triangle into a square of stars."
    },
    {
        day: "Days 13-14",
        week: 2,
        title: "Revision",
        focus: "Loop rebuilds and HackerRank basics",
        theory: "Rebuilding from memory exposes what you really understand and what only feels familiar.",
        code: `# Rebuild table.py and pattern.py from a blank file`,
        mistakes: ["Treating recognition as recall."],
        practice: "Rebuild the table and star pattern. Do one HackerRank problem each day."
    },
    {
        day: "Day 15",
        week: 3,
        title: "Function Basics",
        focus: "def, parameters, return values",
        theory: "Functions let you write logic once, name it, and reuse it. This keeps programs DRY: Don't Repeat Yourself.",
        code: `def greet(name):
    return f"Hello, {name}!"

message = greet("Arjun")
print(message)`,
        mistakes: ["Writing greet instead of calling greet('Arjun').", "Defining a function and never using it."],
        practice: "Write is_even(num) that returns True or False."
    },
    {
        day: "Day 16",
        week: 3,
        title: "Temperature Converter",
        focus: "return vs print, formulas, functions",
        theory: "print shows a value. return gives a value back to the program so it can be stored, reused, or passed onward.",
        code: `def celsius_to_fahrenheit(c):
    return (c * 9/5) + 32`,
        mistakes: ["Using print when you need the result later.", "Forgetting to convert input to float."],
        practice: "Add Celsius to Kelvin: K = C + 273.15."
    },
    {
        day: "Day 17",
        week: 3,
        title: "Functions Calling Functions",
        focus: "Composability",
        theory: "Small functions can call each other, letting simple pieces combine into larger behavior.",
        code: `def square(x):
    return x * x

def sum_of_squares(a, b):
    return square(a) + square(b)`,
        mistakes: ["Making one giant function instead of composing smaller pieces."],
        practice: "Write cube(x) and sum_of_cubes(a, b)."
    },
    {
        day: "Days 18-19",
        week: 3,
        title: "Number Guessing Game",
        focus: "Modules, loops, conditionals, functions",
        theory: "This combines variables, loops, conditionals, functions, and Python's random module in one real project.",
        code: `import random

def play_game():
    secret = random.randint(1, 100)
    attempts = 0
    while True:
        guess = int(input("Your guess: "))
        attempts += 1
        if guess == secret:
            print(f"Correct in {attempts} attempts")
            break`,
        mistakes: ["Not counting attempts.", "Forgetting that randint includes both ends."],
        practice: "Add a maximum of 10 attempts and reveal the number on loss."
    },
    {
        day: "Day 20",
        week: 3,
        title: "Proper README",
        focus: "Project presentation and GitHub polish",
        theory: "A README is the first thing people see. It should explain what the repo does and how to run the code.",
        code: `# My Python Learning Journey

## Projects
- calculator.py
- temp_converter.py
- guessing_game.py`,
        mistakes: ["Leaving the README empty.", "Forgetting run instructions."],
        practice: "Commit guessing game plus README and push."
    },
    {
        day: "Day 21",
        week: 3,
        title: "HackerRank Strings",
        focus: "Problem reading and string practice",
        theory: "Read the problem statement twice. Many stuck moments come from misunderstanding the question.",
        code: `# Read, plan, then code.`,
        mistakes: ["Coding before understanding input and output."],
        practice: "Solve one HackerRank Strings problem."
    },
    {
        day: "Days 22-24",
        week: 4,
        title: "Rebuild From Memory",
        focus: "Calculator, table, converter, guessing game",
        theory: "Recall beats recognition. A blank-file rebuild shows whether the concepts actually stuck.",
        code: `# Blank file rebuild checklist:
# 1. Calculator
# 2. Multiplication table
# 3. Temperature converter
# 4. Guessing game`,
        mistakes: ["Copying from old files before trying from memory."],
        practice: "Rebuild all four projects and relearn weak spots."
    },
    {
        day: "Day 25",
        week: 4,
        title: "VS Code Mastery",
        focus: "Editor speed, terminal, debugging",
        theory: "Tooling speed removes friction so you can focus on actual problem-solving.",
        code: `Ctrl + /     # comment line
Ctrl + \`     # terminal
Ctrl + P     # jump to file
F5           # debug`,
        mistakes: ["Avoiding the debugger.", "Spending time fighting the editor."],
        practice: "Use shortcuts while editing one old project."
    },
    {
        day: "Days 26-27",
        week: 4,
        title: "Strings + Sets Deep Dive",
        focus: "String methods, slicing, uniqueness",
        theory: "Strings appear everywhere. Sets are useful when uniqueness and fast membership checks matter.",
        code: `s = "hello world"
print(s.upper())
print(s.split())
print(s[::-1])

nums = [1, 2, 2, 3]
unique = set(nums)`,
        mistakes: ["Forgetting sets are unordered.", "Confusing split and replace."],
        practice: "Remove duplicates from a list and reverse a string."
    },
    {
        day: "Days 28-30",
        week: 4,
        title: "Light Revision + DSA Preview",
        focus: "Arrays, final rebuild, consistency",
        theory: "DSA trains you to organize data and reason about efficiency as input grows.",
        code: `# Read: Introduction to Arrays
# Final rebuild: all 4 projects
# Keep the daily commit streak alive`,
        mistakes: ["Starting DSA before the month-one basics are stable."],
        practice: "Read arrays, rebuild projects, and make sure GitHub shows regular progress."
    }
];

const dayList = document.querySelector("#dayList");
const detailPanel = document.querySelector("#detailPanel");
const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-button");
const progressText = document.querySelector("#progressText");
const progressPercent = document.querySelector("#progressPercent");
const progressBar = document.querySelector("#progressBar");
const streakText = document.querySelector("#streakText");
const repoForm = document.querySelector("#repoForm");
const repoInput = document.querySelector("#repoInput");
const repoLink = document.querySelector("#repoLink");
const themeToggle = document.querySelector("#themeToggle");
const dailyChecks = document.querySelectorAll(".daily-grid input");

let activeWeek = "all";
let activeIndex = 0;
const completed = new Set(JSON.parse(localStorage.getItem("pythonRoadmapDone") || "[]"));
const notes = JSON.parse(localStorage.getItem("pythonRoadmapNotes") || "{}");
const savedRepo = localStorage.getItem("pythonRoadmapRepo") || "";
const savedTheme = localStorage.getItem("pythonRoadmapTheme") || "light";
const savedDailyChecks = JSON.parse(localStorage.getItem("pythonRoadmapDailyChecks") || "[]");

function saveProgress() {
    localStorage.setItem("pythonRoadmapDone", JSON.stringify([...completed]));
}

function escapeHTML(value) {
    return value
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function getDayNumbers(item) {
    const range = item.day.match(/Days (\d+)-(\d+)/);
    if (range) {
        const start = Number(range[1]);
        const end = Number(range[2]);
        return Array.from({ length: end - start + 1 }, (_, index) => start + index);
    }

    const single = item.day.match(/Day (\d+)/);
    return single ? [Number(single[1])] : [];
}

function getCompletedDayNumbers() {
    return roadmap.flatMap((item) => (completed.has(item.day) ? getDayNumbers(item) : []));
}

function getStreak() {
    const days = new Set(getCompletedDayNumbers());
    let streak = 0;
    for (let day = 1; day <= 30; day += 1) {
        if (!days.has(day)) break;
        streak += 1;
    }
    return streak;
}

function updateProgress() {
    const completedDays = getCompletedDayNumbers().length;
    const percent = Math.round((completedDays / 30) * 100);
    const streak = getStreak();
    progressText.textContent = `${completedDays} of 30 days complete`;
    progressPercent.textContent = `${percent}%`;
    progressBar.style.width = `${percent}%`;
    streakText.textContent = `Streak: ${streak} ${streak === 1 ? "day" : "days"}`;
}

function matchesFilter(item) {
    const query = searchInput.value.trim().toLowerCase();
    const haystack = `${item.day} ${item.title} ${item.focus} ${item.theory} ${item.practice}`.toLowerCase();
    const weekMatch = activeWeek === "all" || String(item.week) === activeWeek;
    return weekMatch && (!query || haystack.includes(query));
}

function renderList() {
    dayList.innerHTML = "";
    const visible = roadmap.map((item, index) => ({ item, index })).filter(({ item }) => matchesFilter(item));

    if (!visible.length) {
        dayList.innerHTML = `<p class="empty-state">No days match your search.</p>`;
        return;
    }

    visible.forEach(({ item, index }) => {
        const button = document.createElement("button");
        button.className = `day-card ${index === activeIndex ? "active" : ""} ${completed.has(item.day) ? "completed" : ""}`;
        button.type = "button";
        button.dataset.week = item.week;
        button.innerHTML = `
            <small>Week ${item.week} / ${escapeHTML(item.day)}</small>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.focus)}</p>
        `;
        button.addEventListener("click", () => {
            activeIndex = index;
            renderList();
            renderDetail();
        });
        dayList.appendChild(button);
    });
}

function renderDetail() {
    const item = roadmap[activeIndex];
    const isDone = completed.has(item.day);
    const note = notes[item.day] || "";

    detailPanel.innerHTML = `
        <div class="detail-meta">
            <span class="pill">Week ${item.week}</span>
            <span class="pill">${escapeHTML(item.day)}</span>
            <span class="pill">${escapeHTML(item.focus)}</span>
        </div>
        <h2>${escapeHTML(item.title)}</h2>
        <button class="complete-toggle ${isDone ? "done" : ""}" type="button">
            ${isDone ? "Marked complete" : "Mark complete"}
        </button>
        <section class="detail-block">
            <h3>Theory</h3>
            <p>${escapeHTML(item.theory)}</p>
        </section>
        <section class="detail-block">
            <details open>
                <summary class="code-summary">
                    <h3>Code</h3>
                    <span class="code-tools">
                        <button class="copy-code" type="button">Copy code</button>
                    </span>
                </summary>
                <pre><code>${escapeHTML(item.code)}</code></pre>
            </details>
        </section>
        <section class="detail-block">
            <h3>Common mistakes</h3>
            <ul>${item.mistakes.map((mistake) => `<li>${escapeHTML(mistake)}</li>`).join("")}</ul>
        </section>
        <section class="detail-block">
            <h3>Practice</h3>
            <p>${escapeHTML(item.practice)}</p>
        </section>
        <section class="detail-block">
            <h3>My note</h3>
            <textarea class="day-note" placeholder="What tripped you up today? What finally clicked?">${escapeHTML(note)}</textarea>
        </section>
    `;

    detailPanel.querySelector(".complete-toggle").addEventListener("click", () => {
        if (completed.has(item.day)) {
            completed.delete(item.day);
        } else {
            completed.add(item.day);
        }
        saveProgress();
        updateProgress();
        renderList();
        renderDetail();
    });

    detailPanel.querySelector(".copy-code").addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();
        await navigator.clipboard.writeText(item.code);
        event.currentTarget.textContent = "Copied";
        setTimeout(() => {
            event.currentTarget.textContent = "Copy code";
        }, 1200);
    });

    detailPanel.querySelector(".day-note").addEventListener("input", (event) => {
        notes[item.day] = event.target.value;
        localStorage.setItem("pythonRoadmapNotes", JSON.stringify(notes));
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        activeWeek = button.dataset.week;
        renderList();
    });
});

searchInput.addEventListener("input", renderList);

function setupRepoLink(url) {
    repoInput.value = url;
    repoLink.hidden = !url;
    if (url) {
        repoLink.href = url;
    }
}

repoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const url = repoInput.value.trim();
    localStorage.setItem("pythonRoadmapRepo", url);
    setupRepoLink(url);
});

function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");
    themeToggle.textContent = theme === "dark" ? "Light" : "Dark";
    localStorage.setItem("pythonRoadmapTheme", theme);
}

themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    applyTheme(nextTheme);
});

dailyChecks.forEach((checkbox, index) => {
    checkbox.checked = savedDailyChecks.includes(index);
    checkbox.addEventListener("change", () => {
        const checkedIndexes = [...dailyChecks]
            .map((item, itemIndex) => (item.checked ? itemIndex : null))
            .filter((itemIndex) => itemIndex !== null);
        localStorage.setItem("pythonRoadmapDailyChecks", JSON.stringify(checkedIndexes));
    });
});

setupRepoLink(savedRepo);
applyTheme(savedTheme);
renderList();
renderDetail();
updateProgress();
