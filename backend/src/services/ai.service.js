const { GoogleGenAI } = require("@google/genai")
const { z } = require("zod")
const { zodToJsonSchema } = require("zod-to-json-schema")
const puppeteer = require("puppeteer")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function isTemporaryModelError(error) {
    const status = error.status || error.code
    const message = error.message || ""

    return status === 503 || message.includes("\"code\": 503") || message.includes("UNAVAILABLE")
}

function isQuotaError(error) {
    const status = error.status || error.code
    const message = error.message || ""

    return status === 429 || message.includes("\"code\": 429") || message.includes("RESOURCE_EXHAUSTED") || message.includes("quota")
}

async function generateContentWithRetry(request, retries = 2) {
    let lastError

    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            return await ai.models.generateContent(request)
        }
        catch (error) {
            lastError = error

            if (!isTemporaryModelError(error) || attempt === retries) {
                throw error
            }

            await sleep(1000 * (attempt + 1))
        }
    }

    throw lastError
}


const interviewReportSchema = z.object({
    matchScore: z.number().describe(
        "A score between 0 and 100 indicating how well the candidate matches the job"
    ),

    technicalQuestions: z.array(
        z.object({
            question: z.string().describe(
                "Technical interview question"
            ),
            intention: z.string().describe(
                "Why the interviewer is asking this question"
            ),
            answer: z.string().describe(
                "How the candidate should answer"
            )
        })
    ).describe(
        "Exactly 15 technical interview questions tailored to the resume and job description"
    ),

    behavioralQuestions: z.array(
        z.object({
            question: z.string().describe(
                "Behavioral interview question"
            ),
            intention: z.string().describe(
                "Why the interviewer is asking this question"
            ),
            answer: z.string().describe(
                "How the candidate should answer"
            )
        })
    ).describe(
        "Exactly 10 behavioral interview questions tailored to the candidate"
    ),

    hrQuestions: z.array(
        z.object({
            question: z.string().describe(
                "HR interview question"
            ),
            intention: z.string().describe(
                "Why the interviewer is asking this question"
            ),
            answer: z.string().describe(
                "How the candidate should answer"
            )
        })
    ).describe(
        "Exactly 5 HR interview questions tailored to the candidate profile"
    ),

    skillGaps: z.array(
        z.object({
            skill: z.string().describe(
                "Missing skill"
            ),
            severity: z.enum([
                "low",
                "medium",
                "high"
            ]).describe(
                "Skill gap severity"
            )
        })
    ).describe(
        "Skill gaps in candidate profile"
    ),

    preparationPlan: z.array(
        z.object({
            day: z.number().describe(
                "Day number"
            ),
            focus: z.string().describe(
                "Focus area"
            ),
            tasks: z.array(
                z.string()
            ).describe(
                "Tasks for the day"
            )
        })
    ).describe(
        "Preparation roadmap"
    ),

    title: z.string().describe(
        "Job title"
    )
})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {


const prompt = `
You are an expert interviewer and hiring manager.

Generate a comprehensive interview report for the candidate.

CANDIDATE RESUME:
${resume}

SELF DESCRIPTION:
${selfDescription}

TARGET JOB DESCRIPTION:
${jobDescription}

Requirements:

1. Generate EXACTLY 15 technical interview questions.

2. Generate EXACTLY 10 behavioral interview questions.

3. Generate EXACTLY 5 HR interview questions.

4. Questions must be personalized using:
   - Candidate resume
   - Skills
   - Projects
   - Education
   - Experience
   - Job description

5. If the candidate belongs to a non-technical field
   (doctor, teacher, lawyer, accountant, HR, marketing, finance, nursing, etc.)
   generate profession-specific questions.

6. Questions should range from beginner to advanced level.

7. Questions must resemble real interview questions used by recruiters.

8. For every question provide:
   - question
   - interviewer intention
   - ideal answer strategy

9. Generate a realistic match score from 0 to 100.

10. Identify skill gaps.

11. Create a preparation plan.

12. Generate a suitable job title.

Important:

Return:
- EXACTLY 15 technicalQuestions
- EXACTLY 10 behavioralQuestions
- EXACTLY 5 hrQuestions

Total Questions = 30

Return only valid JSON matching the provided schema.
`

    const response = await generateContentWithRetry({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(interviewReportSchema),
        }
    })

    return JSON.parse(response.text)


}



async function generatePdfFromHtml(htmlContent) {
    const browser = await puppeteer.launch()
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" })

    const pdfBuffer = await page.pdf({
        format: "A4", margin: {
            top: "20mm",
            bottom: "20mm",
            left: "15mm",
            right: "15mm"
        }
    })

    await browser.close()

    return pdfBuffer
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {

    const resumePdfSchema = z.object({
        html: z.string().describe("The HTML content of the resume which can be converted to PDF using any library like puppeteer")
    })

    const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `

    const response = await generateContentWithRetry({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: zodToJsonSchema(resumePdfSchema),
        }
    })


    const jsonContent = JSON.parse(response.text)

    const pdfBuffer = await generatePdfFromHtml(jsonContent.html)

    return pdfBuffer

}

module.exports = { generateInterviewReport, generateResumePdf, isQuotaError, isTemporaryModelError }
