// htmlContemporarySidebar.js
export const generatetemp3 = (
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
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Contemporary Sidebar Resume</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      margin: 0; padding: 0; background-color: #f8f9fa;
      min-height: 100vh;
      padding: 20px;
    }
    .resume-page-wrapper {
      max-width: 1200px;
      margin: 0 auto;
      background-color: white;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.1);
      overflow: hidden;
      display: flex;
      min-height: 1000px;
    }

    /* Sidebar */
    .sidebar {
      width: 350px;
      background-color: #2c3e50;
      color: white;
      padding: 40px 30px;
      display: flex;
      flex-direction: column;
      gap: 30px;
      box-sizing: border-box;
    }
    .profile-header {
      text-align: center;
      padding-bottom: 20px;
      border-bottom: 2px solid #34495e;
    }
    .profile-header h1 {
      font-size: 28px;
      font-weight: 700;
      margin: 0 0 10px 0;
      letter-spacing: 1px;
      line-height: 1.2;
    }
    .profile-header p {
      font-size: 16px;
      color: #ecf0f1;
      margin: 0;
      font-weight: 300;
      letter-spacing: 0.5px;
    }

    /* Sections */
    section {
      /* general section styling if needed */
    }
    .section-title {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 15px;
      color: #ecf0f1;
      text-transform: uppercase;
      letter-spacing: 1px;
    }

    /* Contact */
    .contact p {
      margin: 8px 0;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      line-height: 1.6;
    }
    .contact p span.label {
      font-weight: 600;
      min-width: 60px;
    }
    .contact p span.value {
      color: #bdc3c7;
      word-break: break-word;
    }
    .contact a {
      color: #3498db;
      text-decoration: none;
      word-break: break-all;
    }

    /* Skills */
    .skills-list {
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 14px;
    }
    .skills-list li {
      margin: 8px 0;
      padding: 8px 12px;
      background-color: #34495e;
      border-radius: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .skills-list li span.level {
      font-size: 12px;
      color: #95a5a6;
      font-weight: 300;
    }

    /* Cards: Education & Certifications */
    .card {
      background-color: #34495e;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 15px;
    }
    .card h3 {
      font-size: 16px;
      font-weight: 600;
      margin: 0 0 5px 0;
      color: #ecf0f1;
    }
    .card.subtitle {
      font-size: 14px;
      color: #bdc3c7;
      margin: 3px 0;
      font-weight: 500;
    }
    .card.text {
      font-size: 12px;
      color: #95a5a6;
      margin: 3px 0;
    }
    .card.extra {
      font-size: 12px;
      color: #3498db;
      margin: 5px 0 0 0;
      font-style: italic;
    }
    .card a {
      color: #3498db;
      text-decoration: none;
    }

    /* Main content */
    main {
      flex: 1;
      padding: 40px;
      background-color: #ffffff;
      box-sizing: border-box;
    }
    .main-title {
      font-size: 24px;
      font-weight: 700;
      color: #2c3e50;
      margin-bottom: 30px;
      position: relative;
      padding-bottom: 10px;
    }
    .summary p {
      font-size: 16px;
      line-height: 1.7;
      color: #34495e;
      margin: 0;
      text-align: justify;
    }

    /* Experience */
    .exp-item {
      margin-bottom: 35px;
      padding: 25px;
      background-color: #f8f9fa;
      border-radius: 10px;
      border-left: 4px solid #3498db;
      box-sizing: border-box;
    }
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 10px;
      flex-wrap: wrap;
      gap: 10px;
    }
    .exp-role {
      font-size: 20px;
      font-weight: 600;
      color: #2c3e50;
      margin: 0;
    }
    .exp-date {
      font-size: 14px;
      color: #7f8c8d;
      font-weight: 500;
      background-color: #ecf0f1;
      padding: 4px 12px;
      border-radius: 20px;
    }
    .exp-company {
      font-size: 16px;
      color: #3498db;
      margin: 5px 0 15px 0;
      font-weight: 500;
    }
    .exp-description {
      margin: 0;
      padding-left: 20px;
      font-size: 15px;
      line-height: 1.6;
      color: #34495e;
    }
    .exp-description li {
      margin-bottom: 8px;
    }
  </style>
</head>
<body>

<div class="resume-page-wrapper">

  <!-- Sidebar -->
  <aside class="sidebar">
    <div class="profile-header">
      <h1>${firstname} ${lastname}</h1>
      <p>${professionaltitle}</p>
    </div>

    <section class="contact">
      <h2 class="section-title">Contact</h2>
      <p><span class="label">Phone:</span><span class="value">${phone}</span></p>
      <p><span class="label">Email:</span><span class="value">${email}</span></p>
      <p><span class="label">Address:</span><span class="value">${district} ${state}</span></p>
      <p><span class="label">LinkedIn:</span>
        <span class="value"><a href="${linkedin}" target="_blank" rel="noopener noreferrer">${linkedin}</a></span>
      </p>
    </section>

   ${skillsdata.length>0?
         `
         <section class="skills">
      <h2 class="section-title">Skills</h2>
      <ul class="skills-list">
        ${skillsdata.map(skill=>
            `
             <li><span>${skill.skill}</span> <span class="level">${skill.level}</span></li>
      
            `
        )}
       
      </ul>
    </section>
         `

   :""}
    

   ${educationdata.length>0?

    `
     <section class="education">
      <h2 class="section-title">Education</h2>
      ${educationdata.map(edu=>

        `
        <div class="card">
        <h3>${edu.institute}</h3>
        <p class="subtitle">${edu.field}</p>
        <p class="text">${edu.degree}</p>
        <p class="text">${new Date(edu.startdate).toLocaleDateString()}</p>
         <p class="text">${new Date(edu.enddate).toLocaleDateString()}</p>
      </div>
        `
      )}
      
    </section>
    `
  :"" }
   

  ${certificationdata.length>0?
    `
    
     <section class="certifications">
      <h2 class="section-title">Certifications</h2>
      ${certificationdata.map(cert=>
        `
        <div class="card">
        <h3>${cert.title}</h3>
        <p class="text">${cert.issued}</p>
        <p class="text">${new Date(cert.issuedate).toLocaleDateString()}</p>
        <p class="text">${cert.credentialid}</p>
        <a href="${cert.credentialurl}" target="_blank" rel="noopener noreferrer">View Credential →</a>
      </div>
        `
      )}
      
   
    </section>
    `
  :""}

   
  </aside>

  <!-- Main Content -->
  <main>
    <section class="summary">
      <h2 class="main-title">Professional Summary</h2>
      <p>
       ${summary}
      </p>
    </section>

      ${experiencedata.length>0?
        `
           <section class="experience">
      <h2 class="main-title">Professional Experience</h2>
        ${experiencedata.map(exp=>
            `
             <div class="exp-item">
        <div class="exp-header">
          <h3 class="exp-role">${exp.role}</h3>
          <span class="exp-date">${new Date(exp.startdate).toLocaleDateString()} to ${new Date(exp.enddate).toLocaleDateString()}</span>
        </div>
        <p class="exp-company">>${exp.company}</p>
        <ul class="exp-description">
          <li>${exp.description}</li>
                
        </ul>
      </div>
            `
        )}
     

     

    </section>
        
        `
     :'' }
    
  </main>

</div>

</body>
</html>

  `;
};
