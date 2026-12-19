const REPOSITORY = "akhilapm55/github-actions-docker-cicd";

const API_URL = `https://api.github.com/repos/${REPOSITORY}/actions/runs?per_page=5`;

const workflowContainer = document.getElementById("workflow-status");
const activityContainer = document.getElementById("activity-list");

// Format dates for display
function formatDate(dateString) {
    return new Date(dateString).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Convert GitHub workflow status into a dashboard status
function getWorkflowStatus(run) {
    if (run.status !== "completed") {
        return {
            label: run.status === "in_progress" ? "Running" : "Queued",
            className: "pending"
        };
    }

    if (run.conclusion === "success") {
        return { label: "Success", className: "success" };
    }

    return { label: run.conclusion || "Failed", className: "failure" };
}

// Create an element safely using textContent
function createElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    return element;
}

// Display workflow runs
function displayWorkflows(runs) {
    workflowContainer.replaceChildren();

    if (!runs.length) {
        workflowContainer.textContent = "No workflow runs found.";
        return;
    }

    runs.forEach(run => {
        const status = getWorkflowStatus(run);

        const item = createElement("div", "workflow-item", "");

        const details = createElement("div", "", "");

        const link = createElement(
            "a",
            "workflow-name",
            run.name || "GitHub Actions Workflow"
        );

        link.href = run.html_url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const time = createElement(
            "p",
            "workflow-time",
            `Branch: ${run.head_branch || "unknown"} · ${formatDate(run.created_at)}`
        );

        const badge = createElement(
            "span",
            `workflow-badge ${status.className}`,
            status.label
        );

        details.append(link, time);
        item.append(details, badge);

        workflowContainer.appendChild(item);
    });
}

// Display recent activity
function displayActivity(runs) {
    activityContainer.replaceChildren();

    if (!runs.length) {
        activityContainer.textContent = "No recent activity found.";
        return;
    }

    runs.forEach(run => {
        const status = getWorkflowStatus(run);

        const item = createElement("div", "activity-item", "");

        const description = createElement(
            "span",
            "",
            `${run.name || "Workflow"} — ${status.label}`
        );

        const time = createElement(
            "span",
            "",
            formatDate(run.created_at)
        );

        item.append(description, time);

        item.style.cursor = "pointer";

        item.addEventListener("click", () => {
            window.open(
                run.html_url,
                "_blank",
                "noopener,noreferrer"
            );
        });

        activityContainer.appendChild(item);
    });
}

// Fetch real GitHub Actions data
async function loadGitHubData() {
    try {
        const response = await fetch(API_URL, {
            headers: {
                Accept: "application/vnd.github+json"
            }
        });

        if (!response.ok) {
            throw new Error(`GitHub API returned ${response.status}`);
        }

        const data = await response.json();
        const runs = data.workflow_runs || [];

        displayWorkflows(runs);
        displayActivity(runs);

    } catch (error) {
        console.error("GitHub API error:", error);

        workflowContainer.textContent =
            "Unable to load workflow data. Please try again later.";

        activityContainer.textContent =
            "Unable to load recent activity.";
    }
}

// Demo chart: these are sample values, not live server metrics
function initializeChart() {
    const canvas = document.getElementById("systemChart");

    if (!canvas || typeof Chart === "undefined") {
        return;
    }

    new Chart(canvas, {
        type: "line",

        data: {
            labels: ["1", "2", "3", "4", "5", "6", "7"],

            datasets: [
                {
                    label: "CPU Usage (%)",
                    data: [35, 48, 40, 65, 45, 55, 42],
                    borderColor: "#6c8cff",
                    backgroundColor: "rgba(108, 140, 255, 0.1)",
                    fill: true,
                    tension: 0.4
                },
                {
                    label: "Memory Usage (%)",
                    data: [50, 45, 58, 52, 68, 60, 55],
                    borderColor: "#35d39a",
                    backgroundColor: "rgba(53, 211, 154, 0.08)",
                    fill: true,
                    tension: 0.4
                }
            ]
        },

        options: {
            responsive: true,
            maintainAspectRatio: false,

            plugins: {
                legend: {
                    labels: {
                        color: "#8291a8",
                        usePointStyle: true
                    }
                }
            },

            scales: {
                x: {
                    ticks: { color: "#8291a8" },
                    grid: { color: "#202d43" }
                },

                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        color: "#8291a8",
                        callback: value => `${value}%`
                    },
                    grid: { color: "#202d43" }
                }
            }
        }
    });
}

// Initialize dashboard
document.addEventListener("DOMContentLoaded", () => {
    loadGitHubData();
    initializeChart();

    // Refresh workflow information every 60 seconds
    setInterval(loadGitHubData, 60000);
});