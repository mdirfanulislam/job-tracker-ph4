const toggleBtn = document.querySelectorAll('.toggle-btn');

toggleBtn.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // style to all;
        toggleBtn.forEach(active => {
            active.classList.remove('bg-blue-600', 'text-white');
        });
        // style to active btn;
        link.classList.add('text-white', 'bg-blue-600');

        const targetId = link.dataset.target;

        document.querySelectorAll('.toggle-panel').forEach(panel => {
            panel.style.display = panel.id === targetId ? 'block' : 'none';
        });
    });
});


let interviews = [];
let rejected = [];

const jobs = document.querySelectorAll('.btn-list');
const deleteBtn = document.querySelectorAll('#deleteBtn');

jobs.forEach((link, index) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        // clicked section;
        const parentLi = e.target.closest('li');
        const temp = document.getElementById(link.id);

        // disable button after clicked;
        const disableBtn = parentLi.querySelectorAll('.btn-list');
        disableBtn.forEach(btn => {
            btn.disabled = true;
        });

        // Job clone and push modified one;
        const jobClone = parentLi.cloneNode(true);

        const tempInterview = jobClone.querySelectorAll('.btn-list')
        const jobStatus = jobClone.querySelector('span')
        tempInterview.forEach(btn => {
            btn.remove();
        });

        if (temp.innerText === 'INTERVIEW')
            jobStatus.innerText = 'INTERVIEW';
        else
            jobStatus.innerText = 'REJECTED';

        const job = {
            id: Date.now() + index,
            content: jobClone.innerHTML,
        }

        if (temp.innerText === 'INTERVIEW') {
            interviews.push(job);
            showInInterview(job);
        }
        else {
            rejected.push(job);
            showInRejected(job);
        }
    });
});


function showInInterview(job) {
    const li = document.createElement('li');
    li.classList.add('job-info', 'flex', 'items-start', 'justify-between', 'job-card', 'bg-white', 'px-6', 'py-6', 'rounded-xl', 'shadow-sm', 'mb-5');
    li.innerHTML = job.content;

    document.getElementById('totalInterview').innerText = interviews.length;
    document.getElementById('interviewJobList').prepend(li);
}

function showInRejected(job) {
    const li = document.createElement('li');
    li.classList.add('job-info', 'flex', 'items-start', 'justify-between', 'job-card', 'bg-white', 'px-6', 'py-6', 'rounded-xl', 'shadow-sm', 'mb-5');
    li.innerHTML = job.content;

    document.getElementById('totalReject').innerText = rejected.length;
    document.getElementById('rejectJobList').prepend(li);
}

function disableNoJobS() {
    if (parseInt(document.getElementById('totalJob').innerText) > 0) {
        document.getElementById('noJobInTotal').classList.add('hidden');
    }
    else {
        document.getElementById('noJobInTotal').classList.remove('hidden');
    }
}

function disableNoJobSection() {
    if (interviews.length > 0) {
        document.getElementById('noJobInTotal').classList.add('hidden');
    }
    else {
        document.getElementById('noJobInTotal').classList.remove('hidden');
    }
}

function disableNoJobSect() {
    if (rejected.length > 0) {
        document.getElementById('noJobInTotal').classList.add('hidden');
    }
    else {
        document.getElementById('noJobInTotal').classList.remove('hidden');
    }
}

deleteBtn.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('li').remove();
        const totalJob = document.getElementById('totalJob');
        let totalJobCount = parseInt(totalJob.innerText);
        totalJobCount -= 1;
        totalJob.innerText = totalJobCount;

        document.getElementById('availableJob').innerText = totalJobCount;

        if (totalJobCount <= 0) {
            document.getElementById('noJobInTotal').classList.remove('hidden');
        }
    });
});

document.getElementById('interviewJobList').addEventListener('click', (e) => {
    e.preventDefault();
    const btn = e.target.closest('#deleteBtn');
    if (!btn) return;

    const li = btn.closest('li');
    li.remove();

    interviews.length--;
    if (interviews.length <= 0) {
        document.getElementById('noJobInTotal').classList.remove('hidden');
    }

    document.getElementById('totalInterview').innerText = interviews.length;
});

document.getElementById('rejectJobList').addEventListener('click', (e) => {
    e.preventDefault();
    const btn = e.target.closest('#deleteBtn');
    if (!btn) return;

    const li = btn.closest('li');
    li.remove();

    rejected.length--;
    if (rejected.length <= 0) {
        document.getElementById('noJobInTotal').classList.remove('hidden');
    }

    document.getElementById('totalReject').innerText = rejected.length;
});