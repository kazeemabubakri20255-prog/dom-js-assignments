const schoolData = '{"classA":[' +
  '{"name":"Amara",   "CSC101":72, "CSC102":55, "CSC103":68},' +
  '{"name":"Chidi",   "CSC101":40, "CSC102":48, "CSC103":35},' +
  '{"name":"Ngozi",   "CSC101":85, "CSC102":90, "CSC103":78},' +
  '{"name":"Emeka",   "CSC101":60, "CSC102":52, "CSC103":44}],' +
  '"classB":[' +
  '{"name":"Fatima",  "CSC101":91, "CSC102":88, "CSC103":95},' +
  '{"name":"Tunde",   "CSC101":30, "CSC102":45, "CSC103":50},' +
  '{"name":"Blessing","CSC101":77, "CSC102":63, "CSC103":70},' +
  '{"name":"Seun",    "CSC101":55, "CSC102":49, "CSC103":58}]}';

const PASS_MARK = 50;
const data = JSON.parse(schoolData);
const container = document.getElementById("resultsContainer");

for (const className in data) {
  const heading = document.createElement("h2");
  heading.textContent = className;
  container.appendChild(heading);

  const table = document.createElement("table");
  table.innerHTML = `<thead><tr><th>Name</th><th>Average</th><th>Status</th></tr></thead><tbody></tbody>`;
  const tbody = table.querySelector("tbody");

  data[className].forEach(student => {
    const scores = [student.CSC101, student.CSC102, student.CSC103];
    const total = scores.reduce((sum, score) => sum + score, 0);
    const average = (total / scores.length).toFixed(1);
    const status = average >= PASS_MARK ? "Pass" : "Fail";

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${average}</td>
      <td class="${status.toLowerCase()}">${status}</td>
    `;
    tbody.appendChild(row);
  });

  container.appendChild(table);
}