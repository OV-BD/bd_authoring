/**
 * Generates a standard SCORM 1.2/2004 imsmanifest.xml
 */
export const generateManifest = (title: string, version: '1.2' | '2004' = '2004') => {
  const isV12 = version === '1.2';

  return `<?xml version="1.0" standalone="no" ?>
<manifest identifier="BD_LMS_AUTHORING_${Date.now()}" version="1"
          xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
          xmlns:adlcp="${isV12 ? 'http://www.adlnet.org/xsd/adlcp_rootv1p2' : 'http://www.adlnet.org/xsd/adlcp_v1p3'}"
          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
          xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                              http://www.imsglobal.org/xsd/imsmd_rootv1p2 imsmd_rootv1p2.xsd
                              ${isV12 ? 'http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd' : 'http://www.adlnet.org/xsd/adlcp_v1p3 adlcp_v1p3.xsd'}">
  <metadata>
    <schema>ADL SCORM</schema>
    <schemaversion>${isV12 ? '1.2' : '2004 4th Edition'}</schemaversion>
  </metadata>
  <organizations default="BairesDev_Org">
    <organization identifier="BairesDev_Org">
      <title>${title}</title>
      <item identifier="item_1" identifierref="resource_1">
        <title>Start Module</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="resource_1" type="webcontent" adlcp:scormType="sco" href="index.html">
      <file href="index.html"/>
    </resource>
  </resources>
</manifest>`;
};

/**
 * Generates the JavaScript Logic for the ReportingRulesEngine to be embedded in the player.
 */
export const getReportingScript = (version: '1.2' | '2004', rule: string, mastery: number) => {
  return `
/**
 * ReportingRulesEngine
 * Manages the communication between an eLearning module and an LMS.
 */
class ReportingRulesEngine {
    constructor(standard, reportingRule, masteryScore = 80) {
        this.standard = standard;
        this.reportingRule = reportingRule;
        this.masteryScore = masteryScore;
        this.api = this.findSCORMAPI();
    }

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

    recordScore(score) {
        if (!this.api) return;
        if (this.standard === '2004') {
            const scaled = (score / 100).toFixed(2);
            this.api.SetValue("cmi.score.scaled", scaled);
            this.api.SetValue("cmi.score.raw", score.toString());
        } else {
            this.api.LMSSetValue("cmi.core.score.raw", score.toString());
        }
    }

    submitResults(currentScore, isCourseFinished) {
        if (!this.api) return;
        this.recordScore(currentScore);
        const isPassed = currentScore >= this.masteryScore;

        if (this.standard === '2004') {
            this.handle2004(isPassed, isCourseFinished);
            this.api.Commit("");
        } else {
            this.handle12(isPassed, isCourseFinished);
            this.api.LMSCommit("");
        }
    }

    handle2004(isPassed, isCourseFinished) {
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

    handle12(isPassed, isCourseFinished) {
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

(function() {
    const engine = new ReportingRulesEngine('${version}', '${rule.replace('-', '_')}', ${mastery});
    
    window.initLMS = function() {
        const api = engine.findSCORMAPI();
        if (api) {
            if (api.Initialize) api.Initialize("");
            else if (api.LMSInitialize) api.LMSInitialize("");
            console.log("SCORM Pipeline Active via ReportingRulesEngine");
        }
    };

    window.setComplete = function() {
        // Simulation of full completion for demonstration
        engine.submitResults(100, true);
        alert('Module status synchronized via Architectural Reporting Engine.');
    };
})();
`;
};

// Deprecated static script, keeping for backwards compat if needed but getReportingScript is preferred
export const scormWrapperScript = `
(function() {
  console.warn("Legacy SCORM Wrapper Active. Use getReportingScript for dynamic logic.");
})();
`;
