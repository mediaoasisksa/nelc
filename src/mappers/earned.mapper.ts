export function buildEarnedStatement(data: {
    learnerEmail: string;
    learnerName: string;
  
    courseId: string;
    courseName: string;
  
    certificateId: string;
    certificateName: string;
    certificateUrl: string;
  }) {
    return {
      actor: {
        mbox: `mailto:${data.learnerEmail}`,
        name: data.learnerName,
        objectType: "Agent"
      },
      verb: {
        id: "http://id.tincanapi.com/verb/earned",
        display: { "en-US": "earned" }
      },
      object: {
        id: `${data.courseId}/certificate/${data.certificateId}`,
        definition: {
          name: { "en-US": data.certificateName },
          type:
            "https://www.opigno.org/en/tincan_registry/activity_type/certificate"
        },
        objectType: "Activity"
      },
      context: {
        platform: process.env.NELC_PLATFORM,
        language: process.env.NELC_LANGUAGE,
        extensions: {
          "http://id.tincanapi.com/extension/jws-certificate-location":
            data.certificateUrl
        },
        contextActivities: {
          parent: [
            {
              id: data.courseId,
              definition: {
                name: { "en-US": data.courseName },
                type: "https://w3id.org/xapi/cmi5/activitytype/course"
              },
              objectType: "Activity"
            }
          ]
        }
      },
      timestamp: new Date().toISOString()
    };
  }
  