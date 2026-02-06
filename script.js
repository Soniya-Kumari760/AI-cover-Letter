const form = document.getElementById("coverForm");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const role = document.getElementById("role").value.trim();
  const company = document.getElementById("company").value.trim();
  const skills = document.getElementById("skills").value.trim();

  output.textContent = "Generating cover letter...";

  const letter = mockAI(name, role, company, skills);
  output.textContent = letter;
});

function mockAI(name, role, company, skills) {
  return `
Dear Hiring Manager,

I am excited to apply for the ${role} position at ${company}. 
My name is ${name}, and I bring strong skills in ${skills} along with a deep motivation to grow and contribute professionally.

I have developed practical abilities through continuous learning and hands-on projects. My technical and problem-solving skills allow me to quickly adapt to new challenges and deliver quality work.

I am especially interested in ${company} because of its professional reputation and innovation culture. I am confident that my dedication, learning mindset, and skill set will allow me to contribute positively to your team.

Thank you for considering my application. I would welcome the opportunity to discuss how I can add value to your organization.

Sincerely,
${name}
`;
}
copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(output.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => copyBtn.textContent = "Copy", 1500);
});

async function generateWithGemini(name, role, company, skills) {

  const prompt = `
You are a professional cover letter writer.

Write a personalized cover letter.

Candidate Name: ${name}
Job Role: ${role}
Company Name: ${company}
Key Skills: ${skills}

Keep it professional, 180-220 words.
Return only the letter.
`;

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    }
  );

  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
}
