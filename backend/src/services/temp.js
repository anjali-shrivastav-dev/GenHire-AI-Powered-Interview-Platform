const path = require("path")

require("dotenv").config({
    path: path.join(__dirname, "../../.env"),
    quiet: true
})

const { generateInterviewReport } = require("./ai.service")

const resume = `Anjali Shrivastav
Software Engineer | Full Stack Developer
Email: anjalishrivastav@example.com
Phone: +91-9876543210
LinkedIn: linkedin.com/in/anjalishrivastav
GitHub: github.com/anjalishrivastav

Professional Summary:
Highly skilled and motivated Software Engineer with 5 years of experience in full stack development. Proficient in JavaScript, Python, and Java, with a strong background in building scalable web applications. Adept at working in fast-paced environments and delivering high-quality code on time.

Technical Skills:
Programming Languages: JavaScript, Python, Java
Frameworks: React, Node.js, Django, Spring Boot
Databases: MongoDB, MySQL, PostgreSQL
Tools: Git, Docker, AWS, Jenkins
Soft Skills: Problem-solving, Communication, Teamwork, Time Management

Professional Experience:
Software Engineer | Tech Solutions Inc. | June 2019 - Present
- Developed and maintained web applications using React and Node.js, resulting in a 20% increase in user engagement.
- Collaborated with cross-functional teams to design and implement new features, improving customer satisfaction by 15%.
- Optimized database queries, reducing response times by 30% and enhancing overall application performance.

Junior Software Developer | Web Innovators | January 2017 - May 2019
- Assisted in the development of e-commerce platforms using Django and React, contributing to a 25% increase in sales.
- Participated in code reviews and provided constructive feedback, fostering a culture of continuous improvement.
- Implemented automated testing frameworks, increasing code coverage and reducing bugs by 40%.

Education:
Bachelor of Technology in Computer Science | XYZ University | 2013 - 2017
- Graduated with Honors, GPA: 3.8/4.0
- Relevant Coursework: Data Structures, Algorithms, Database Systems, Software Engineering

Certifications:
- Certified JavaScript Developer | JavaScript Institute | 2020
- AWS Certified Solutions Architect | Amazon Web Services | 2021`

const selfDescription = "I am a passionate software engineer with a strong desire to learn and grow in the field of technology. I enjoy solving complex problems and building innovative solutions that can make a positive impact on users. I am a team player who values collaboration and open communication, and I am always eager to take on new challenges that can help me expand my skill set and contribute to the success of the projects I work on."

const jobDescription = "We are looking for a skilled Software Engineer to join our dynamic team. The ideal candidate will have experience in full stack development, with proficiency in JavaScript, Python, and Java. The role involves designing and implementing scalable web applications, collaborating with cross-functional teams, and optimizing performance. Strong problem-solving skills and the ability to work in a fast-paced environment are essential. Experience with React, Node.js, Django, Spring Boot, MongoDB, MySQL, PostgreSQL, Git, Docker, AWS, and Jenkins is highly desirable."

async function main() {
    try {
        const report = await generateInterviewReport({
            resume,
            selfDescription,
            jobDescription
        })

        console.log("AI_RESPONSE_OK")
        console.log(JSON.stringify(report, null, 2))
    } catch (error) {
        console.error("AI_RESPONSE_FAILED")
        console.error(error.stack || error.message || error)
        process.exit(1)
    }
}

main()
