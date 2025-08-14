// htmlContemporarySidebar.js
export const generateContemporarySidebarResumeHTML = (
  profiledata,
  experiencedata,
  educationdata,
  certificationdata,
  skillsdata
) => {
  const {
    firstname = "Add name",
    lastname = "",
    professionaltitle = "Add professional title",
    phone = "add phone no.",
    email = "add email",
    district = "add district",
    state = "add state",
    linkedin = "add linkedin link",
    summary = "add professional summary"
  } = profiledata || {};

  const skills = skillsdata || [];
  const experiences = experiencedata || [];
  const educations = educationdata || [];
  const certifications = certificationdata || [];

  const formatDate = (dateStr, opts = { month: "short", year: "numeric" }) =>
    dateStr ? new Date(dateStr).toLocaleDateString("en-US", opts) : "";
  const formatYear = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString("en-US", { year: "numeric" }) : "";

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <style>
      body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #fff; }
      .cs-resume-page-wrapper { display: flex; justify-content: center; padding: 20px; }
      .cs-resume-container { display: flex; max-width: 900px; width: 100%; border: 1px solid #ccc; }
      .cs-sidebar { width: 35%; background: #f5f5f5; padding: 20px; box-sizing: border-box; }
      .cs-main-content { width: 65%; padding: 20px; box-sizing: border-box; }
      .cs-profile-header h1 { margin: 0; font-size: 24px; }
      .cs-title { font-size: 16px; color: #555; }
      .cs-sidebar-title { font-size: 16px; margin-bottom: 8px; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
      .cs-sidebar-section { margin-bottom: 20px; }
      .cs-skills-list, .cs-exp-description-list { list-style: disc; padding-left: 20px; }
      .cs-main-title { font-size: 18px; margin-bottom: 8px; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
      .cs-experience-item, .cs-education-item, .cs-certification-item { margin-bottom: 16px; }
      .cs-exp-header { display: flex; justify-content: space-between; }
      .cs-exp-company-location { font-size: 14px; color: #666; }
      .cs-edu-field, .cs-edu-institute, .cs-cert-issuer, .cs-cert-date, .cs-cert-id { font-size: 14px; color: #666; }
      .cs-cert-link { color: #0066cc; text-decoration: none; }
    </style>
  </head>
  <body>
    <div class="cs-resume-page-wrapper">
      <div class="cs-resume-container">
        <!-- Sidebar -->
        <aside class="cs-sidebar">
          <div class="cs-profile-header">
            <h1>${firstname} ${lastname}</h1>
            <p class="cs-title">${professionaltitle}</p>
          </div>
          <section class="cs-sidebar-section">
            <h2 class="cs-sidebar-title">Contact</h2>
            <p><strong>Phone:</strong> ${phone}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Address:</strong> ${district}</p>
            <p><strong>Address:</strong> ${state}</p>
            <p><strong>LinkedIn:</strong> <a href="https://${linkedin}" target="_blank">${linkedin}</a></p>
          </section>
          ${
            skills.length
              ? `<section class="cs-sidebar-section">
                  <h2 class="cs-sidebar-title">Skills</h2>
                  <ul class="cs-skills-list">
                    ${skills.map(s => `<li>${s.skill}${s.level ? ` (${s.level})` : ''}</li>`).join("")}
                  </ul>
                </section>`
              : ""
          }
          ${
            educations.length
              ? `<section class="cs-sidebar-section">
                  <h2 class="cs-sidebar-title">Education</h2>
                  ${educations.map(edu => `
                    <div class="cs-education-item">
                      <h3>${edu.degree}</h3>
                      <p class="cs-edu-field">${edu.field}</p>
                      <p class="cs-edu-institute">${edu.institute}</p>
                      <p>${formatYear(edu.startdate)} - ${edu.enddate ? formatYear(edu.enddate) : 'Present'}</p>
                      ${edu.extra ? `<p>${edu.extra}</p>` : ""}
                    </div>
                  `).join("")}
                </section>`
              : ""
          }
          ${
            certifications.length
              ? `<section class="cs-sidebar-section">
                  <h2 class="cs-sidebar-title">Certifications</h2>
                  ${certifications.map(cert => `
                    <div class="cs-certification-item">
                      <h3>${cert.title}</h3>
                      <p class="cs-cert-issuer">Issued by: ${cert.issued}</p>
                      <p class="cs-cert-date">On: ${formatDate(cert.issuedate)}</p>
                      ${cert.credentialid ? `<p class="cs-cert-id">ID: ${cert.credentialid}</p>` : ""}
                      ${cert.credentialurl ? `<p><a class="cs-cert-link" href="${cert.credentialurl}" target="_blank">View Credential</a></p>` : ""}
                      ${cert.media ? `<p>Media: ${cert.media}</p>` : ""}
                    </div>
                  `).join("")}
                </section>`
              : ""
          }
        </aside>
        <!-- Main content -->
        <main class="cs-main-content">
          <section>
            <h2 class="cs-main-title">Summary</h2>
            <p>${summary}</p>
          </section>
          ${
            experiences.length
              ? `<section>
                  <h2 class="cs-main-title">Experience</h2>
                  ${experiences.map(exp => `
                    <div class="cs-experience-item">
                      <div class="cs-exp-header">
                        <h3>${exp.role}</h3>
                        <span>${formatDate(exp.startdate)} - ${exp.enddate ? formatDate(exp.enddate) : "Present"}</span>
                      </div>
                      <p class="cs-exp-company-location">${exp.company} | ${exp.location}</p>
                      ${
                        exp.description
                          ? `<ul class="cs-exp-description-list">${exp.description.split("\n").map(d => `<li>${d.trim()}</li>`).join("")}</ul>`
                          : ""
                      }
                    </div>
                  `).join("")}
                </section>`
              : ""
          }
        </main>
      </div>
    </div>
  </body>
  </html>
  `;
};
