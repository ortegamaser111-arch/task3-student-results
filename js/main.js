// ===== الخطوة 2: الكلاس مع الكبسلة وحماية البيانات =====
class Student {
  #name;
  #grades = [];
  #attendance;

  constructor(name, g1, g2, g3, attendance) {
    this.name = name;
    this.grades = [g1, g2, g3];
    this.attendance = attendance;
  }

  set name(value) {
    if (!value || value.trim() === "") {
      throw new Error("من فضلك اكتب اسم الطالب!");
    }
    this.#name = value.trim();
  }
  get name() { return this.#name; }

  set grades(arr) {
    arr.forEach((g, i) => {
      if (g === "" || g === null || isNaN(g)) {
        throw new Error(`درجة المادة ${i + 1} فارغة! اكتب رقم من 0 لـ 100`);
      }
      if (g < 0 || g > 100) {
        throw new Error(`درجة المادة ${i + 1} لازم تكون بين 0 و 100`);
      }
    });
    this.#grades = arr.map(Number);
  }
  get grades() { return this.#grades; }

  set attendance(value) {
    if (value === "" || value === null || isNaN(value)) {
      throw new Error("نسبة الحضور فارغة! اكتب رقم من 0 لـ 100");
    }
    if (value < 0 || value > 100) {
      throw new Error("نسبة الحضور لازم تكون بين 0 و 100");
    }
    this.#attendance = Number(value);
  }
  get attendance() { return this.#attendance; }

  getAverage() {
    let sum = this.#grades.reduce((a, b) => a + b, 0);
    return sum / this.#grades.length;
  }
}

// ===== الخطوة 3: التفاعل مع الشاشة =====
let studentsList = [];

const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsListDiv = document.getElementById("studentsListDiv");
const reportDiv = document.getElementById("reportDiv");

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("d-none");
}
function hideError() {
  errorBox.classList.add("d-none");
  errorBox.textContent = "";
}

addBtn.onclick = function () {
  try {
    hideError();

    let newStudent = new Student(
      studentNameInput.value,
      Number(grade1Input.value),
      Number(grade2Input.value),
      Number(grade3Input.value),
      Number(attendanceInput.value)
    );

    studentsList.push(newStudent);

    if (studentsList.length === 1) studentsListDiv.innerHTML = "";
    studentsListDiv.innerHTML += `
      <div class="alert alert-success">
        <strong>${newStudent.name}</strong> - المتوسط: ${newStudent.getAverage().toFixed(2)} - الحضور: ${newStudent.attendance}%
      </div>
    `;

    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";

  } catch (error) {
    showError(error.message);
  }
};

// ===== الخطوة 4: لجنة الرأفة =====
mercyBtn.onclick = function () {
  if (studentsList.length === 0) {
    reportDiv.innerHTML = `<div class="alert alert-info">مفيش طلاب خالص عشان نعمل لجنة رأفة!</div>`;
    return;
  }

  let struggling = studentsList.filter(s => {
    let avg = s.getAverage();
    return avg >= 40 && avg < 50;
  });

  let newAverages = struggling.map(s => s.getAverage() + 5);

  let generalAvg = 0;
  if (newAverages.length > 0) {
    let sum = newAverages.reduce((acc, curr) => acc + curr, 0);
    generalAvg = sum / newAverages.length;
  }

  reportDiv.innerHTML = `
    <div class="alert alert-warning">
      <h5>📊 نتيجة لجنة الرأفة</h5>
      <p><strong>عدد الطلاب المتعثرين:</strong> ${struggling.length}</p>
      <p><strong>أسماؤهم:</strong> ${struggling.length > 0 ? struggling.map(s => s.name).join(" - ") : "لا يوجد"}</p>
      <p><strong>المتوسط العام بعد الرأفة:</strong> ${generalAvg.toFixed(2)}</p>
      <hr>
      <p><strong>التفاصيل:</strong></p>
      <ul>
        ${struggling.map(s => `<li>${s.name}: كان ${s.getAverage().toFixed(2)} -> بقى ${(s.getAverage() + 5).toFixed(2)}</li>`).join("")}
      </ul>
    </div>
  `;
};