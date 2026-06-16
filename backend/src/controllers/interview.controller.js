const pdfParse = require("pdf-parse")
const { generateInterviewReport, generateResumePdf, isQuotaError, isTemporaryModelError } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")

async function getResumeText(file) {
    if (!file) {
        return ""
    }

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(file.buffer))).getText()
    return resumeContent.text
}

function handleGenerateReportError(error, res) {
    if (isTemporaryModelError(error)) {
        return res.status(503).json({
            message: "The AI model is temporarily busy. Please try again in a minute."
        })
    }

    if (isQuotaError(error)) {
        return res.status(429).json({
            message: "Gemini API quota exceeded. Please wait for the quota reset or use a different API key/billing plan."
        })
    }

    const errorMessage = error.message || ""

    console.error("Failed to generate interview report:", error)

    return res.status(500).json({
        message: "Failed to generate interview report.",
        error: errorMessage
    })
}

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {
    try {
        const { selfDescription, jobDescription } = req.body

        if (!jobDescription) {
            return res.status(400).json({
                message: "Please provide jobDescription."
            })
        }

        if (!req.file && !selfDescription) {
            return res.status(400).json({
                message: "Please upload a resume PDF or provide selfDescription."
            })
        }

        const resumeText = await getResumeText(req.file)

        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        })

        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interViewReportByAi
        })

        res.status(201).json({
            message: "Interview report generated successfully.",
            interviewReport
        })
    }
    catch (error) {
        return handleGenerateReportError(error, res)
    }

}

/**
 * @description Controller to generate an unsaved interview report for guest users.
 */
async function generateGuestInterviewReportController(req, res) {
    try {
        const { selfDescription, jobDescription } = req.body

        if (!jobDescription) {
            return res.status(400).json({
                message: "Please provide jobDescription."
            })
        }

        if (!req.file && !selfDescription) {
            return res.status(400).json({
                message: "Please upload a resume PDF or provide selfDescription."
            })
        }

        const resumeText = await getResumeText(req.file)

        const interViewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        })

        res.status(200).json({
            message: "Guest interview report generated successfully.",
            interviewReport: {
                _id: "guest",
                resume: resumeText,
                selfDescription,
                jobDescription,
                ...interViewReportByAi
            }
        })
    }
    catch (error) {
        return handleGenerateReportError(error, res)
    }
}

/**
 * @description Controller to get interview report by interviewId.
 */
async function getInterviewReportByIdController(req, res) {

    const { interviewId } = req.params

    const interviewReport = await interviewReportModel.findOne({ _id: interviewId, user: req.user.id })

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}


/** 
 * @description Controller to get all interview reports of logged in user.
 */
async function getAllInterviewReportsController(req, res) {
    const interviewReports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


/**
 * @description Controller to generate resume PDF based on user self description, resume and job description.
 */
async function generateResumePdfController(req, res) {
    const { interviewReportId } = req.params

    const interviewReport = await interviewReportModel.findById(interviewReportId)

    if (!interviewReport) {
        return res.status(404).json({
            message: "Interview report not found."
        })
    }

    const { resume, jobDescription, selfDescription } = interviewReport

    const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription })

    res.set({
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`
    })

    res.send(pdfBuffer)
}

module.exports = { generateInterViewReportController, generateGuestInterviewReportController, getInterviewReportByIdController, getAllInterviewReportsController, generateResumePdfController }
