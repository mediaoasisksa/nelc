export function buildRegisteredStatement(data: any) {
    return {
      actor: {
        mbox: `mailto:${data.learnerEmail}`,
        name: data.learnerName,
        objectType: "Agent"
      },
      verb: {
        id: "http://adlnet.gov/expapi/verbs/registered",
        display: { "en-US": "registered" }
      },
      object: {
        id: data.courseId,
        definition: {
          name: { "en-US": data.courseName },
          description: { "en-US": data.courseDescription },
          type: "https://w3id.org/xapi/cmi5/activitytype/course"
        },
        objectType: "Activity"
      },
      context: {
        instructor: {
          name: data.instructorName,
          mbox: `mailto:${data.instructorEmail}`
        },
        platform: process.env.NELC_PLATFORM,
        language: process.env.NELC_LANGUAGE,
        extensions: {
          "https://nelc.gov.sa/extensions/platform": {
            name: {
              "ar-SA": data.platformNameAr,
              "en-US": data.platformNameEn
            }
          },
          "https://nelc.gov.sa/extensions/duration": data.totalDurationISO,
          "https://nelc.gov.sa/extensions/learner_mobile_no": data.learnerMobile,
          "https://nelc.gov.sa/extensions/learner_full_name": data.learnerName,
          "https://nelc.gov.sa/extensions/learner_nationality": data.learnerNationality,
          "https://nelc.gov.sa/extensions/date_of_birth": data.learnerDOB
        }
      },
      timestamp: new Date().toISOString()
    };
  }
  