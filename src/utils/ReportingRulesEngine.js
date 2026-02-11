/**
 * ReportingRulesEngine (Standard & Superior Tracking)
 * Orchestrates communication between eLearning modules and modern LRS/LMS architectures.
 * Supported Protocols: SCORM 1.2, SCORM 2004, xAPI, cmi5.
 */

// Architectural Verb URIs
const VERB_PASSED = "http://adlnet.gov/expapi/verbs/passed";
const VERB_FAILED = "http://adlnet.gov/expapi/verbs/failed";
const VERB_COMPLETED = "http://adlnet.gov/expapi/verbs/completed";
const VERB_INTERACTED = "http://adlnet.gov/expapi/verbs/interacted";
const VERB_TERMINATED = "http://adlnet.gov/expapi/verbs/terminated";

const EXTENSION_NAMESPACE = "http://your-platform.com/xapi/extensions/";

export class ReportingRulesEngine {
    constructor(config) {
        /**
         * config: {
         *   standard: '1.2' | '2004' | 'xapi' | 'cmi5',
         *   reportingRule: 'pass_fail' | 'pass_incomplete' | 'complete_incomplete',
         *   masteryScore: number (0-100),
         *   actor: { name: string, mbox: string },
         *   activityId: string
         * }
         */
        this.standard = config.standard;
        this.reportingRule = config.reportingRule;
        this.masteryScore = config.masteryScore || 80;
        this.actor = config.actor || { name: "Learner", mbox: "learner@bairesdev.com" };
        this.activityId = config.activityId || "http://bairesdev.lms/activity/default";

        this.api = this.findSCORMAPI();
    }

    /**
     * Locate the SCORM API (1.2 or 2004)
     */
    findSCORMAPI() {
        let win = window;
        let tries = 0;
        while (!win.API && !win.API_1484_11 && win.parent && win.parent !== win) {
            tries++;
            if (tries > 500) return null;
            win = win.parent;
        }
        return win.API_1484_11 || win.API;
    }

    /**
     * Normalizes scores for the active pipeline
     */
    recordScore(score) {
        const scaled = (score / 100).toFixed(2);

        if (this.standard === '2004') {
            if (this.api) {
                this.api.SetValue("cmi.score.scaled", scaled);
                this.api.SetValue("cmi.score.raw", score.toString());
            }
        } else if (this.standard === '1.2') {
            if (this.api) {
                this.api.LMSSetValue("cmi.core.score.raw", score.toString());
            }
        }
        // xAPI/cmi5 recording happens inside statement generation
    }

    /**
     * Constructs a valid xAPI Statement
     */
    generateXapiStatement(verbCode, scoreObj, extensions = {}) {
        const verbMap = {
            'passed': { id: VERB_PASSED, display: { "en-US": "passed" } },
            'failed': { id: VERB_FAILED, display: { "en-US": "failed" } },
            'completed': { id: VERB_COMPLETED, display: { "en-US": "completed" } },
            'interacted': { id: VERB_INTERACTED, display: { "en-US": "interacted" } },
            'terminated': { id: VERB_TERMINATED, display: { "en-US": "terminated" } }
        };

        const statement = {
            actor: {
                name: this.actor.name,
                mbox: `mailto:${this.actor.mbox}`
            },
            verb: verbMap[verbCode],
            object: {
                id: this.activityId,
                definition: { type: "http://adlnet.gov/expapi/activities/module" }
            },
            result: {
                extensions: {}
            },
            timestamp: new Date().toISOString()
        };

        if (scoreObj) {
            statement.result.score = {
                raw: scoreObj.raw,
                min: scoreObj.min || 0,
                max: scoreObj.max || 100,
                scaled: scoreObj.scaled || (scoreObj.raw / 100)
            };
        }

        // Map extensions to platform namespace
        Object.keys(extensions).forEach(key => {
            statement.result.extensions[`${EXTENSION_NAMESPACE}${key}`] = extensions[key];
        });

        return statement;
    }

    /**
     * Submit Superior Tracking Data (AI, Heatmaps, etc.)
     */
    submitSuperiorData(dataPacket) {
        if (this.standard === 'xapi' || this.standard === 'cmi5') {
            const statement = this.generateXapiStatement('interacted', null, dataPacket);
            console.log("ReportingRulesEngine: Dispatching Superior Statement", statement);
            // In a real environment, this would call LRS.sendStatement(statement)
        } else {
            console.log("ReportingRulesEngine: SCORM Pipeline Active - Superior Data Logged Locally:", dataPacket);
        }
    }

    /**
     * Command Object Matrix for modern status calculation
     */
    calculateStatus(currentScore, isCourseFinished) {
        const isPassed = currentScore >= this.masteryScore;
        const result = {
            shouldSendStatement: true,
            verb: "interacted",
            score: { raw: currentScore, min: 0, max: 100, scaled: currentScore / 100 }
        };

        switch (this.reportingRule) {
            case 'pass_fail':
                result.verb = isPassed ? "passed" : "failed";
                break;

            case 'pass_incomplete':
                if (isPassed) {
                    result.verb = "passed";
                } else {
                    // cmi5 Rule: If Pass/Incomplete is selected and user fails, only send terminated
                    result.verb = (this.standard === 'cmi5' || this.standard === 'xapi') ? "terminated" : "incomplete";
                }
                break;

            case 'complete_incomplete':
                result.verb = isCourseFinished ? "completed" : "interacted";
                break;
        }

        return result;
    }

    /**
     * Main Synthesis Execution method
     */
    submitResults(currentScore, isCourseFinished, superiorExtensions = {}) {
        const cmd = this.calculateStatus(currentScore, isCourseFinished);

        // Handle Traditional SCORM
        if (this.standard === '1.2' || this.standard === '2004') {
            this.recordScore(currentScore);
            if (this.api) {
                if (this.standard === '2004') {
                    this.api.SetValue("cmi.success_status", cmd.verb === 'passed' ? 'passed' : (cmd.verb === 'failed' ? 'failed' : 'unknown'));
                    this.api.SetValue("cmi.completion_status", isCourseFinished || cmd.verb === 'passed' ? 'completed' : 'incomplete');
                    this.api.Commit("");
                } else {
                    this.api.LMSSetValue("cmi.core.lesson_status", cmd.verb);
                    this.api.LMSCommit("");
                }
            }
        }

        // Handle modern xAPI/cmi5
        if (this.standard === 'xapi' || this.standard === 'cmi5') {
            const statement = this.generateXapiStatement(cmd.verb, cmd.score, superiorExtensions);
            console.log(`ReportingRulesEngine: [${this.standard.toUpperCase()}] Framework Dispatching Result Statement:`, statement);
        }
    }
}
