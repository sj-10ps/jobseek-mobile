// html1.js
export const generateResumeHTML = (
  profiledata,
  experiencedata,
  educationdata,
  certificationdata,
  skillsdata
) => {
  const { firstname, lastname, professionaltitle, phone, email, district, state, linkedin, summary } = profiledata || {};
  const skills = skillsdata || [];
  const experiences = experiencedata || [];
  const educations = educationdata || [];
  const certifications = certificationdata || [];

  const formatDate = (dateStr, opts = { month: 'short', year: 'numeric' }) =>
    dateStr ? new Date(dateStr).toLocaleDateString('en-US', opts) : '';
  const formatYear = (dateStr) =>
    dateStr ? new Date(dateStr).toLocaleDateString('en-US', { year: 'numeric' }) : '';

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <style>
        body { font-family: Arial, sans-serif; padding: 20px; background-color: #fff; line-height: 1.5; }
        .resume-page-wrapper { min-width: 600px; }
        .page-header-outside { position: sticky; top: 0; background: #fff; padding-bottom: 10px; border-bottom: 2px solid #ddd; }
        .name-outside { font-size: 28px; margin: 0; }
        .professional-title-outside { font-size: 18px; color: #555; }
        .resume-container { margin-top: 20px; }
        .contact-info span, .contact-info a { margin-right: 8px; font-size: 14px; color: #444; }
        section { margin-top: 20px; }
        h2 { font-size: 18px; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin-bottom: 8px; }
        .skills-grid { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill-item { background: #f2f2f2; padding: 4px 8px; border-radius: 4px; font-size: 14px; }
        .experience-item, .education-item, .certification-item { margin-bottom: 16px; }
        .company-info, .institute-info, .certification-details { font-size: 14px; color: #666; }
        .description-list { margin: 6px 0 0 20px; }
      </style>
    </head>
    <body>
      <div class="resume-page-wrapper">
        <header class="page-header-outside">
          <h1 class="name-outside">${firstname || ''} ${lastname || ''}</h1>
          <p class="professional-title-outside">${professionaltitle || ''}</p>
        </header>
        <div class="resume-container">
          <div class="contact-info">
            <span>${phone || ''}</span> |
            <span>${email || ''}</span> |
            <span>${district || ''}</span> |
            <span>${state || ''}</span> |
            ${linkedin ? `<a href="https://${linkedin}" target="_blank">${linkedin}</a>` : ''}
          </div>
          <section>
            <h2>PROFESSIONAL SUMMARY</h2>
            <p>${summary || ''}</p>
          </section>
          <section>
            <h2>SKILLS</h2>
            <div class="skills-grid">
              ${skills.length
                ? skills.map(s => `<div class="skill-item">${s.skill}${s.level ? ` (${s.level})` : ''}</div>`).join('')
                : `<div class="skill-item">Project Management</div>`}
            </div>
          </section>
          <section>
            <h2>WORK EXPERIENCE</h2>
            ${experiences.length
              ? experiences.map(exp => `
                <div class="experience-item">
                  <h3>${exp.role}</h3>
                  <p class="company-info">${exp.company} | ${exp.location} | ${formatDate(exp.startdate)} - ${exp.enddate ? formatDate(exp.enddate) : 'Present'}</p>
                  ${exp.description ? `<ul class="description-list">${exp.description.split('\n').map(d => `<li>${d}</li>`).join('')}</ul>` : ''}
                </div>`).join('')
              : `<div class="experience-item"><h3>Job Title</h3><p>Company Name | Location</p></div>`}
          </section>
          ${educations.length
            ? `<section><h2>EDUCATION</h2>${
                educations.map(edu => `
                  <div class="education-item">
                    <h3>${edu.degree} in ${edu.field}</h3>
                    <p class="institute-info">${edu.institute} | ${formatYear(edu.startdate)} - ${edu.enddate ? formatYear(edu.enddate) : 'Present'}</p>
                  </div>`).join('')
              }</section>`
            : ''}
          ${certifications.length
            ? `<section><h2>CERTIFICATIONS</h2>${
                certifications.map(cert => `
                  <div class="certification-item">
                    <h3>${cert.title}</h3>
                    <p class="certification-details">Issued by ${cert.issued} on ${formatDate(cert.issuedate)}</p>
                  </div>`).join('')
              }</section>`
            : ''}
        </div>
      </div>
    </body>
    </html>
  `;
};
