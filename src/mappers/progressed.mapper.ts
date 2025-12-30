export function buildProgressedStatement(data: {
    learnerEmail: string;
    learnerName: string;
  
    courseId: string;
    courseName: string;
  
    completedUnits: number;
    totalUnits: number;
  }) {
    const progress =
      data.totalUnits === 0
        ? 0
        : Number((data.completedUnits / data.totalUnits).toFixed(2));
  
    return {
      actor: {
        mbox: `mailto:${data.learnerEmail}`,
        name: data.learnerName,
        objectType: "Agent"
      },
      verb: {
        id: "http://adlnet.gov/expapi/verbs/progressed",
        display: { "en-US": "progressed" }
      },
      object: {
        id: data.courseId,
        definition: {
          name: { "en-US": data.courseName },
          type: "https://w3id.org/xapi/cmi5/activitytype/course"
        },
        objectType: "Activity"
      },
      context: {
        platform: process.env.NELC_PLATFORM,
        language: process.env.NELC_LANGUAGE
      },
      result: {
        score: {
          scaled: progress
        },
        completion: progress >= 1
      },
      timestamp: new Date().toISOString()
    };
  }
  