function analyzeResume() {
  const name = document.getElementById("name").value.trim();
  const skills = document.getElementById("skills").value.trim().toLowerCase();
  const position = document.getElementById("position").value.trim().toLowerCase();
  const result = document.getElementById("resultText");

  if (!name || !skills || !position) {
    result.textContent = "Sila lengkapkan semua maklumat calon.";
    return;
  }

  // Senarai kemahiran penting berdasarkan jawatan (contoh asas)
  const jobSkills = {
    "data analyst": ["python", "excel", "sql", "analisis data"],
    "guru": ["komunikasi", "pedagogi", "penulisan", "kepimpinan"],
    "software developer": ["javascript", "html", "css", "git"]
  };

  let requiredSkills = jobSkills[position] || [];
  let userSkills = skills.split(",").map(s => s.trim());
  let matched = userSkills.filter(skill => requiredSkills.includes(skill));

  let score = 0;
  if (requiredSkills.length > 0) {
    score = Math.round((matched.length / requiredSkills.length) * 10);
  } else {
    score = Math.floor(Math.random() * 6) + 5; // skor rawak jika jawatan tiada dalam senarai
  }

  result.innerHTML = `<strong>${name}</strong> mendapat skor kesesuaian <strong>${score}/10</strong> untuk jawatan <strong>${position}</strong>. <br> Kemahiran sepadan: ${matched.join(", ") || "Tiada"}`;
}
