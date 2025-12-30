export function buildCompletedStatement(data: {
    learnerEmail: string;
    learnerName: string;
    activityId: string;
    activityName: string;
    activityType: "lesson" | "course";
  }) {
    return {
      actor: {
        mbox: `mailto:${data.learnerEmail}`,
        name: data.learnerName,
        objectType: "Agent"
      },
      verb: {
        id: "http://adlnet.gov/expapi/verbs/completed",
        display: { "en-US": "completed" }
      },
      object: {
        id: data.activityId,
        definition: {
          name: { "en-US": data.activityName },
          type:
            data.activityType === "course"
              ? "https://w3id.org/xapi/cmi5/activitytype/course"
              : "http://adlnet.gov/expapi/activities/lesson"
        },
        objectType: "Activity"
      },
      context: {
        platform: process.env.NELC_PLATFORM,
        language: process.env.NELC_LANGUAGE
      },
      timestamp: new Date().toISOString()
    };
  }
  