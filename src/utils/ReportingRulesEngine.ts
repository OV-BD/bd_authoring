/**
 * ReportingRulesEngine
 * Manages the communication between an eLearning module and an LMS,
 * abstracting SCORM 1.2 vs 2004 differences based on architectural reporting rules.
 */
export class ReportingRulesEngine {
    private standard: '1.2' | '2004';
    private reportingRule: 'pass_fail' | 'pass_incomplete' | 'complete_incomplete';
    private masteryScore: number;
    private api: any;

    /**
     * @param standard - '1.2' or '2004'
     * @param reportingRule - 'pass_fail', 'pass_incomplete', or 'complete_incomplete'
     * @param masteryScore - Passing threshold (0-100)
     */
    constructor(standard: '1.2' | '2004', reportingRule: 'pass_fail' | 'pass_incomplete' | 'complete_incomplete', masteryScore: number = 80) {
        this.standard = standard;
        this.reportingRule = reportingRule;
        this.masteryScore = masteryScore;
        this.api = this.findSCORMAPI();
    }

    /**
     * Logic to locate the SCORM API in the window hierarchy
     */
    private findSCORMAPI(): any {
        let win: any = window;
        let tries = 0;
        while (!win.API && !win.API_1484_11 && win.parent && win.parent !== win) {
            tries++;
            if (tries > 500) return null;
            win = win.parent;
        }
        return win.API_1484_11 || win.API;
    }

    /**
     * Normalizes scores based on the SCORM version
     */
    private recordScore(score: number): void {
        if (!this.api) return;

        if (this.standard === '2004') {
            const scaledScore = (score / 100).toFixed(2);
            this.api.SetValue("cmi.score.scaled", scaledScore);
            this.api.SetValue("cmi.score.raw", score.toString());
        } else {
            this.api.LMSSetValue("cmi.core.score.raw", score.toString());
        }
    }

    /**
     * Submits the results to the LMS using the defined Logic Matrix
     * @param currentScore - The user's current score (0-100)
     * @param isCourseFinished - Boolean indicating if the session is logically over
     */
    public submitResults(currentScore: number, isCourseFinished: boolean): void {
        if (!this.api) {
            console.error("ReportingRulesEngine: SCORM API not found. Pipeline bypassed.");
            return;
        }

        // 1. Record the score regardless of the rule (standard behavior)
        this.recordScore(currentScore);

        const isPassed = currentScore >= this.masteryScore;

        if (this.standard === '2004') {
            this.handleSCORM2004Logic(isPassed, isCourseFinished);
        } else {
            this.handleSCORM12Logic(isPassed, isCourseFinished);
        }

        // Commit the changes to the LMS
        if (this.standard === '2004') {
            this.api.Commit("");
        } else {
            this.api.LMSCommit("");
        }
    }

    private handleSCORM2004Logic(isPassed: boolean, isCourseFinished: boolean): void {
        switch (this.reportingRule) {
            case 'pass_fail':
                this.api.SetValue("cmi.success_status", isPassed ? "passed" : "failed");
                this.api.SetValue("cmi.completion_status", "completed");
                break;

            case 'pass_incomplete':
                if (isPassed) {
                    this.api.SetValue("cmi.success_status", "passed");
                    this.api.SetValue("cmi.completion_status", "completed");
                } else {
                    this.api.SetValue("cmi.success_status", "unknown");
                    this.api.SetValue("cmi.completion_status", "incomplete");
                }
                break;

            case 'complete_incomplete':
                if (isCourseFinished) {
                    this.api.SetValue("cmi.completion_status", "completed");
                }
                break;
        }
    }

    private handleSCORM12Logic(isPassed: boolean, isCourseFinished: boolean): void {
        switch (this.reportingRule) {
            case 'pass_fail':
                this.api.LMSSetValue("cmi.core.lesson_status", isPassed ? "passed" : "failed");
                break;

            case 'pass_incomplete':
                this.api.LMSSetValue("cmi.core.lesson_status", isPassed ? "passed" : "incomplete");
                break;

            case 'complete_incomplete':
                if (isCourseFinished) {
                    this.api.LMSSetValue("cmi.core.lesson_status", "completed");
                }
                break;
        }
    }
}
