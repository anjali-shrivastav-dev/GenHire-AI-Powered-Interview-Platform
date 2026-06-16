import {
    getAllInterviewReports,
    generateInterviewReport,
    generateGuestInterviewReport,
    getInterviewReportById,
    generateResumePdf
} from "../services/interview.api"

import { useCallback, useContext, useEffect } from "react"
import { InterviewContext } from "../interview.context"
import { useParams } from "react-router-dom"
import { useAuth } from "../../auth/hooks/useAuth"

export const useInterview = () => {

    const context = useContext(InterviewContext)
    const { interviewId } = useParams()
    const { user } = useAuth()

    if (!context) {
        throw new Error("useInterview must be used within an InterviewProvider")
    }

    const {
        loading,
        setLoading,
        report,
        setReport,
        reports,
        setReports,
        error,
        setError
    } = context

    const generateReport = useCallback(async ({
        jobDescription,
        selfDescription,
        resumeFile
    }) => {

        setLoading(true)

        try {

            setError("")

            const response = user?.isGuest
                ? await generateGuestInterviewReport({
                    jobDescription,
                    selfDescription,
                    resumeFile
                })
                : await generateInterviewReport({
                    jobDescription,
                    selfDescription,
                    resumeFile
                })

            setReport(response.interviewReport)

            if (!user?.isGuest) {
                setReports((currentReports) => [
                    response.interviewReport,
                    ...currentReports
                ])
            }

            return response.interviewReport

        } catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Failed to generate interview report"

            setError(message)

            throw new Error(message)

        } finally {

            setLoading(false)

        }

    }, [ setError, setLoading, setReport, setReports, user ])



    const getReportById = useCallback(async (interviewId) => {

        setLoading(true)

        try {

            setError("")

            if (user?.isGuest && interviewId === "guest") {
                return null
            }

            const response = await getInterviewReportById(interviewId)

            setReport(response.interviewReport)

            return response.interviewReport

        } catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Failed to load interview report"

            setError(message)

            throw new Error(message)

        } finally {

            setLoading(false)

        }

    }, [ setError, setLoading, setReport, user ])



    const getReports = useCallback(async () => {

        setLoading(true)

        try {

            setError("")

            if (user?.isGuest) {
                setReports([])
                return []
            }

            const response = await getAllInterviewReports()

            setReports(response.interviewReports)

            return response.interviewReports

        } catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Failed to load interview reports"

            setError(message)

            throw new Error(message)

        } finally {

            setLoading(false)

        }

    }, [ setError, setLoading, setReports, user ])



    const getResumePdf = useCallback(async (interviewReportId) => {

        setLoading(true)

        try {

            setError("")

            const response = await generateResumePdf({
                interviewReportId
            })

            const url = window.URL.createObjectURL(
                new Blob([ response ], {
                    type: "application/pdf"
                })
            )

            const link = document.createElement("a")

            link.href = url

            link.setAttribute(
                "download",
                `resume_${interviewReportId}.pdf`
            )

            document.body.appendChild(link)

            link.click()

            link.remove()

            window.URL.revokeObjectURL(url)

        } catch (error) {

            const message =
                error.response?.data?.message ||
                error.message ||
                "Failed to download resume PDF"

            setError(message)

            throw new Error(message)

        } finally {

            setLoading(false)

        }

    }, [ setError, setLoading ])



    useEffect(() => {

        if (interviewId) {
            getReportById(interviewId)
        } else {
            getReports()
        }

    }, [ interviewId, getReportById, getReports ])



    return {
        loading,
        report,
        reports,
        error,
        setError,
        generateReport,
        getReportById,
        getReports,
        getResumePdf
    }

}