// بيانات مسؤول افتراضي
const adminCredentials = { username: "admin", password: "1234" };
// بيانات محلية
let users = [];
let lessons = []; // [{ name, url }]
let videos = []; // [{ name, url }]
let lives = []; // [{ title, link }]
let baridiPayments = []; // [{lessonIndex, username, ref, proofURL, status: 'pending'|'approved'}]

let currentUser = null; // { username, role: 'admin'|'user' }

const loginSection = document.getElementById("login-section");
const loginForm = document.getElementById("login-form");
const platformContent = document.getElementById("platform-content");
const sidebar = document.getElementById("sidebar");

const addUserBtn = document.getElementById("add-user-btn");
const addUserForm = document.getElementById("add-user-form");
const usersSection = document.getElementById("users-section");
const usersTableBody = document.querySelector("#users-table tbody");
const addLessonBtn = document.getElementById("add-lesson-btn");
const lessonUpload = document.getElementById("lesson-upload");
const lessonsList = document.getElementById("lessons-list");
const addVideoBtn = document.getElementById("add-video-btn");
const videoUpload = document.getElementById("video-upload");
const videosList = document.getElementById("videos-list");
const showUsersBtn = document.getElementById("show-users-btn");
const logoutBtn = document.getElementById("logout-btn");
const addLiveBtn = document.getElementById("add-live-btn");
const addLiveForm = document.getElementById("add-live-form");
const liveSection = document.getElementById("live-section");
const liveList = document.getElementById("live-list");
const baridiRequestsSection = document.getElementById("baridi-requests-section");
const baridiRequestsTableBody = document.querySelector("#baridi-requests-table tbody");

// روابط الشريط العلوي
const homeLink = document.getElementById("home-link");
const lessonsLink = document.getElementById("lessons-link");
const videosLink = document.getElementById("videos-link");
const liveNavLink = document.getElementById("live-link");

// سيكشنات رئيسية
const lessonsSection = document.getElementById("lessons-section");
const videosSection = document.getElementById("videos-section");

// =====================================================================
// تسجيل الدخول للمسؤول أو المستخدم
loginForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const user = document.getElementById("login-username").value.trim();
    const pass = document.getElementById("login-password").value.trim();
    // تحقق من صلاحية الأدمن
    if (user === adminCredentials.username && pass === adminCredentials.password) {
        currentUser = { username: user, role: "admin" };
        showPlatform();
        return;
    }
    // تحقق من المستخدمين العاديين
    const foundUser = users.find(u => u.username === user && u.password === pass && u.status === "مفعل");
    if (foundUser) {
        currentUser = { username: user, role: "user" };
        showPlatform();
        return;
    }
    alert("بيانات الدخول خاطئة أو الحساب محظور!");
});

function showPlatform() {
    loginSection.style.display = "none";
    platformContent.style.display = "block";
    if (currentUser.role === "admin") {
        addUserBtn.style.display = "";
        addLessonBtn.style.display = "";
        addVideoBtn.style.display = "";
        showUsersBtn.style.display = "";
        addLiveBtn.style.display = "";
    } else {
        addUserBtn.style.display = "none";
        addLessonBtn.style.display = "none";
        addVideoBtn.style.display = "none";
        showUsersBtn.style.display = "none";
        addLiveBtn.style.display = "none";
    }
    logoutBtn.style.display = "";
    renderUsers();
    renderLessons();
    renderVideos();
    renderLives();
    renderBaridiRequests();
    lessonsSection.style.display = "block";
    videosSection.style.display = "block";
    liveSection.style.display = "none";
    usersSection.style.display = "none";
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
}

// =====================================================================
// تسجيل الخروج
logoutBtn.onclick = function() {
    currentUser = null;
    loginForm.reset();
    loginSection.style.display = "block";
    platformContent.style.display = "none";
}

// =====================================================================
// إظهار وإخفاء النماذج والسيكشنات حسب الأزرار
addUserBtn.onclick = () => {
    addUserForm.style.display = addUserForm.style.display === "none" ? "block" : "none";
    usersSection.style.display = "none";
    addLiveForm.style.display = "none";
};
addLessonBtn.onclick = () => {
    lessonUpload.click();
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
};
addVideoBtn.onclick = () => {
    videoUpload.click();
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
};
showUsersBtn.onclick = () => {
    usersSection.style.display = usersSection.style.display === "none" ? "block" : "none";
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
};
addLiveBtn.onclick = () => {
    addLiveForm.style.display = addLiveForm.style.display === "none" ? "block" : "none";
    addUserForm.style.display = "none";
    usersSection.style.display = "none";
};

// =====================================================================
// إضافة مستخدم جديد
addUserForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const username = document.getElementById("new-username").value.trim();
    const password = document.getElementById("new-password").value.trim();
    if (!username || !password) return;
    if (users.some(u => u.username === username)) {
        alert("اسم المستخدم مستخدم سابقًا!");
        return;
    }
    users.push({ username, password, status: "مفعل" });
    renderUsers();
    addUserForm.reset();
    addUserForm.style.display = "none";
});

function renderUsers() {
    usersTableBody.innerHTML = "";
    users.forEach((user, i) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${user.username}</td>
            <td>${user.password}</td>
            <td>${user.status}</td>
            <td>
                <button onclick="toggleBan(${i})">${user.status === "مفعل" ? "حظر" : "رفع الحظر"}</button>
            </td>
        `;
        usersTableBody.appendChild(tr);
    });
}

window.toggleBan = function(index) {
    users[index].status = users[index].status === "مفعل" ? "محظور" : "مفعل";
    renderUsers();
};

// =====================================================================
// رفع درس جديد (ملف)
lessonUpload.addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (file) {
        const url = URL.createObjectURL(file);
        lessons.push({ name: file.name, url });
        renderLessons();
    }
    lessonUpload.value = "";
});

function renderLessons() {
    lessonsList.innerHTML = "";
    lessons.forEach((lesson, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span>${lesson.name}</span>
            <a class="lesson-download" href="${lesson.url}" download="${lesson.name}">تحميل</a>
        `;
        lessonsList.appendChild(li);
    });
}

// =====================================================================
// الفيديوهات
videoUpload.addEventListener("change", function(e) {
    const file = e.target.files[0];
    if (file) {
        const videoURL = URL.createObjectURL(file);
        videos.push({ name: file.name, url: videoURL });
        renderVideos();
    }
    videoUpload.value = "";
});

function renderVideos() {
    videosList.innerHTML = "";
    videos.forEach((video, i) => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${video.name}</strong>
            <a class="video-download" href="${video.url}" download="${video.name}">تحميل</a>
            <br>
            <video controls width="250">
                <source src="${video.url}">
                متصفحك لا يدعم تشغيل الفيديو.
            </video>
        `;
        videosList.appendChild(li);
    });
}

// =====================================================================
// الدروس المباشرة Google Meet
addLiveForm.addEventListener("submit", function(e) {
    e.preventDefault();
    const title = document.getElementById("live-title").value.trim();
    const link = document.getElementById("live-link-input").value.trim();
    if (!title || !link) return;
    lives.push({ title, link });
    renderLives();
    addLiveForm.reset();
    addLiveForm.style.display = "none";
});

function renderLives() {
    liveList.innerHTML = "";
    lives.forEach((live, i) => {
        if (currentUser && currentUser.role === "user") {
            let paid = baridiPayments.some(p => p.username === currentUser.username && p.lessonIndex === i && p.status === "approved");
            let pending = baridiPayments.some(p => p.username === currentUser.username && p.lessonIndex === i && p.status === "pending");
            if (paid) {
                liveList.innerHTML += `
                    <li>
                        <span class="live-title">${live.title}</span>
                        <span>
                            <a class="live-join" href="${live.link}" target="_blank" rel="noopener">ادخل للدرس</a>
                        </span>
                    </li>
                `;
            } else if (pending) {
                liveList.innerHTML += `
                    <li>
                        <span class="live-title">${live.title}</span>
                        <span style="color: #888;">بانتظار تفعيل الإدارة ...</span>
                    </li>
                `;
            } else {
                liveList.innerHTML += `
                    <li>
                        <span class="live-title">${live.title}</span>
                        <span>
                            <button class="live-join" onclick="showBaridiModal(${i})">انضمام الآن</button>
                        </span>
                    </li>
                `;
            }
        } else if (currentUser && currentUser.role === "admin") {
            liveList.innerHTML += `
                <li>
                    <span class="live-title">${live.title}</span>
                    <span>
                        <a class="live-join" href="${live.link}" target="_blank" rel="noopener">انضمام الآن</a>
                        <button class="delete-live" onclick="deleteLive(${i})">حذف</button>
                    </span>
                </li>
            `;
        }
    });

    // للأدمن: عرض جدول الطلبات
    baridiRequestsSection.style.display = (currentUser && currentUser.role === "admin") ? "" : "none";
    if (currentUser && currentUser.role === "admin") renderBaridiRequests();
}
window.deleteLive = function(index) {
    lives.splice(index, 1);
    // حذف كل الطلبات المرتبطة بهذا الدرس
    baridiPayments = baridiPayments.filter(p => p.lessonIndex !== index);
    renderLives();
    renderBaridiRequests();
};

// =====================================================================
// نافذة الدفع عبر بريدي موب
let pendingBaridiIndex = null;
const baridiModal = document.getElementById("baridi-modal");
const closeBaridi = document.getElementById("close-baridi");
const sendBaridiProof = document.getElementById("send-baridi-proof");
const baridiWait = document.getElementById("baridi-wait");
const baridiRef = document.getElementById("baridi-ref");
const baridiProof = document.getElementById("baridi-proof");

window.showBaridiModal = function(index) {
    pendingBaridiIndex = index;
    baridiModal.style.display = "flex";
    baridiWait.style.display = "none";
    baridiRef.value = "";
    baridiProof.value = "";
}

closeBaridi.onclick = function() {
    baridiModal.style.display = "none";
    pendingBaridiIndex = null;
}

sendBaridiProof.onclick = function() {
    const ref = baridiRef.value.trim();
    const proofFile = baridiProof.files[0];
    if (!ref && !proofFile) {
        alert("يرجى إدخال رقم العملية أو رفع صورة الإيصال.");
        return;
    }
    let proofURL = "";
    if (proofFile) {
        proofURL = URL.createObjectURL(proofFile);
    }
    baridiPayments.push({
        lessonIndex: pendingBaridiIndex,
        username: currentUser.username,
        ref,
        proofURL,
        status: 'pending'
    });
    baridiWait.style.display = "block";
    setTimeout(() => {
        baridiModal.style.display = "none";
        renderLives();
        pendingBaridiIndex = null;
    }, 1500);
}

// =====================================================================
// للأدمن: تفعيل الدفع اليدوي
function renderBaridiRequests() {
    baridiRequestsTableBody.innerHTML = "";
    baridiPayments.forEach((p, i) => {
        const lesson = lives[p.lessonIndex] ? lives[p.lessonIndex].title : "(محذوف)";
        baridiRequestsTableBody.innerHTML += `
            <tr>
                <td>${p.username}</td>
                <td>${lesson}</td>
                <td>${p.ref || "-"}</td>
                <td>${p.proofURL ? `<a href="${p.proofURL}" target="_blank">مشاهدة</a>` : "-"}</td>
                <td>${p.status === 'pending' ? "بانتظار التفعيل" : "مفعل"}</td>
                <td>
                    ${p.status === 'pending' ? `<button onclick="approveBaridi(${i})">تفعيل</button>` : ""}
                </td>
            </tr>
        `;
    });
}
window.approveBaridi = function(index) {
    baridiPayments[index].status = "approved";
    renderBaridiRequests();
    renderLives();
}

// =====================================================================
// شريط الاختصارات العلوي - إظهار وإخفاء الأقسام
homeLink.onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "block";
    videosSection.style.display = "block";
    liveSection.style.display = "none";
    usersSection.style.display = "none";
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
    setNavActive(homeLink);
};
lessonsLink.onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "block";
    videosSection.style.display = "none";
    liveSection.style.display = "none";
    usersSection.style.display = "none";
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
    setNavActive(lessonsLink);
};
videosLink.onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "none";
    videosSection.style.display = "block";
    liveSection.style.display = "none";
    usersSection.style.display = "none";
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
    setNavActive(videosLink);
};
liveNavLink.onclick = function(e){
    e.preventDefault();
    lessonsSection.style.display = "none";
    videosSection.style.display = "none";
    liveSection.style.display = "block";
    usersSection.style.display = "none";
    addUserForm.style.display = "none";
    addLiveForm.style.display = "none";
    setNavActive(liveNavLink);
};

function setNavActive(link) {
    document.querySelectorAll('.navbar ul li a').forEach(a => a.classList.remove('active'));
    link.classList.add('active');
}

// =====================================================================
renderUsers();
renderLessons();
renderVideos();
renderLives();
renderBaridiRequests();